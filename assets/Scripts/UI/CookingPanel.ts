/**
 * 烹饪面板UI
 */

import { _decorator, Component, Node, ScrollView, Prefab, instantiate, Button, Label, Slider } from 'cc';
import { CookingSystem } from '../Game/CookingSystem';

const { ccclass, property } = _decorator;

@ccclass('CookingPanel')
export class CookingPanel extends Component {
    @property(ScrollView)
    recipeScrollView: ScrollView | null = null;

    @property(Node)
    cookingQueueContainer: Node | null = null;

    @property(Prefab)
    recipeItemPrefab: Prefab | null = null;

    @property(Prefab)
    cookingProgressPrefab: Prefab | null = null;

    @property(Button)
    closeButton: Button | null = null;

    private cookingSystem: CookingSystem | null = null;

    onLoad(): void {
        if (this.closeButton) {
            this.closeButton.node.on('click', this.close, this);
        }

        this.cookingSystem = this.getComponent(CookingSystem);
        this.node.active = false;
    }

    public open(): void {
        this.node.active = true;
        this.refreshRecipeList();
        this.refreshCookingQueue();
    }

    public close(): void {
        this.node.active = false;
    }

    private refreshRecipeList(): void {
        if (!this.recipeScrollView || !this.cookingSystem) return;

        const content = this.recipeScrollView.content;
        if (!content) return;

        content.removeAllChildren();

        const recipes = this.cookingSystem.getAllRecipes();

        recipes.forEach(recipe => {
            const itemNode = instantiate(this.recipeItemPrefab!);
            // TODO: 设置食谱信息
            content.addChild(itemNode);
        });
    }

    private refreshCookingQueue(): void {
        if (!this.cookingQueueContainer || !this.cookingSystem) return;

        this.cookingQueueContainer.removeAllChildren();

        const queue = this.cookingSystem.getCookingQueue();

        queue.forEach(process => {
            const progressNode = instantiate(this.cookingProgressPrefab!);
            // TODO: 设置进度显示
            this.cookingQueueContainer!.addChild(progressNode);
        });
    }

    update(deltaTime: number): void {
        if (this.node.active && this.cookingSystem) {
            this.refreshCookingQueue();
        }
    }
}
