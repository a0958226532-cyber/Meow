/**
 * 烹饪系统
 */

import { _decorator, Component } from 'cc';
import { RECIPE_CONFIGS } from '../Data/ItemConfig';
import { InventoryManager } from '../Managers/InventoryManager';
import { WalletManager } from '../Managers/WalletManager';
import { ITEM_CONFIGS } from '../Data/ItemConfig';

const { ccclass } = _decorator;

interface CookingProcess {
    recipeId: string;
    productId: string;
    progress: number;
    cookingTime: number;
    isCooking: boolean;
}

@ccclass('CookingSystem')
export class CookingSystem extends Component {
    private cookingQueue: CookingProcess[] = [];
    private maxParallelCooking: number = 2;

    public canCook(recipeId: string): boolean {
        if (this.cookingQueue.length >= this.maxParallelCooking) {
            console.warn('[CookingSystem] 烹饪槽已�?);
            return false;
        }

        const recipe = RECIPE_CONFIGS[recipeId];
        if (!recipe) {
            console.warn('[CookingSystem] 食谱不存�?);
            return false;
        }

        const inventory = InventoryManager.instance;
        if (!inventory) return false;

        // 检查材料是否足�?        for (const ingredient of recipe.ingredients) {
            if (!inventory.hasItem(ingredient.itemId, ingredient.quantity)) {
                console.warn(`[CookingSystem] 材料不足: ${ingredient.itemId}`);
                return false;
            }
        }

        return true;
    }

    public startCooking(recipeId: string): boolean {
        if (!this.canCook(recipeId)) return false;

        const recipe = RECIPE_CONFIGS[recipeId];
        if (!recipe) return false;

        const inventory = InventoryManager.instance;
        if (!inventory) return false;

        // 消耗材�?        for (const ingredient of recipe.ingredients) {
            inventory.removeItem(ingredient.itemId, ingredient.quantity);
        }

        // 添加到烹饪队�?        const process: CookingProcess = {
            recipeId: recipeId,
            productId: recipe.productId,
            progress: 0,
            cookingTime: recipe.cookingTime,
            isCooking: true
        };

        this.cookingQueue.push(process);

        console.log(`[CookingSystem] 开始烹�? ${recipe.name}`);
        return true;
    }

    public cancelCooking(index: number): boolean {
        if (index < 0 || index >= this.cookingQueue.length) return false;

        const process = this.cookingQueue[index];
        this.cookingQueue.splice(index, 1);

        console.log(`[CookingSystem] 取消烹饪: ${process.productId}`);
        return true;
    }

    update(deltaTime: number): void {
        this.cookingQueue.forEach((process, index) => {
            if (process.isCooking) {
                process.progress += deltaTime;

                if (process.progress >= process.cookingTime) {
                    this.completeCooking(index);
                }
            }
        });
    }

    private completeCooking(index: number): void {
        if (index < 0 || index >= this.cookingQueue.length) return;

        const process = this.cookingQueue[index];
        process.isCooking = false;

        const inventory = InventoryManager.instance;
        if (!inventory) return;

        inventory.addItem(process.productId, 1);

        const productConfig = ITEM_CONFIGS[process.productId];
        console.log(`[CookingSystem] 烹饪完成: ${productConfig?.name}`);

        // 从队列移�?        this.cookingQueue.splice(index, 1);
    }

    public getCookingQueue(): CookingProcess[] {
        return this.cookingQueue;
    }

    public getRecipeById(recipeId: string): any {
        return RECIPE_CONFIGS[recipeId];
    }

    public getAllRecipes(): any[] {
        return Object.values(RECIPE_CONFIGS);
    }

    public calculateRecipeCost(recipeId: string): number {
        const recipe = RECIPE_CONFIGS[recipeId];
        if (!recipe) return 0;

        let totalCost = 0;
        for (const ingredient of recipe.ingredients) {
            const config = ITEM_CONFIGS[ingredient.itemId];
            if (config) {
                totalCost += config.basePrice * ingredient.quantity;
            }
        }

        return totalCost;
    }

    public calculateRecipeProfit(recipeId: string): number {
        const recipe = RECIPE_CONFIGS[recipeId];
        if (!recipe) return 0;

        const productConfig = ITEM_CONFIGS[recipe.productId];
        if (!productConfig) return 0;

        const cost = this.calculateRecipeCost(recipeId);
        const revenue = productConfig.basePrice;

        return revenue - cost;
    }
}
