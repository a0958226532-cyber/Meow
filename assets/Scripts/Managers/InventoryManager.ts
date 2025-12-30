/**
 * 库存管理�? * 管理玩家的背包和仓库系统
 */

import { _decorator, Component } from 'cc';
import { ItemData } from '../Data/ItemData';
import { ITEM_CONFIGS } from '../Data/ItemConfig';
import { GAME_EVENTS } from '../Data/GameConstants';

const { ccclass } = _decorator;

/** 库存�?*/
interface InventoryItem {
    /** 物品ID */
    itemId: string;
    /** 物品数据 */
    itemData: ItemData;
    /** 数量 */
    quantity: number;
}

@ccclass('InventoryManager')
export class InventoryManager extends Component {
    /** 单例实例 */
    private static _instance: InventoryManager | null = null;

    /** 库存列表 */
    private _inventory: Map<string, InventoryItem> = new Map();

    /** 背包容量 */
    private _capacity: number = 100;

    /** 单例获取 */
    public static get instance(): InventoryManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (InventoryManager._instance === null) {
            InventoryManager._instance = this;
            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }

    /**
     * 添加物品到库�?     */
    public addItem(itemId: string, quantity: number): boolean {
        if (quantity <= 0) {
            console.warn('[InventoryManager] 添加数量必须大于0');
            return false;
        }

        // 检查是否存�?        const existingItem = this._inventory.get(itemId);
        const currentQuantity = existingItem ? existingItem.quantity : 0;

        // 检查容�?        if (currentQuantity + quantity > this._capacity) {
            console.warn('[InventoryManager] 背包容量不足');
            return false;
        }

        // 添加或更新物�?        if (existingItem) {
            existingItem.quantity += quantity;
            existingItem.itemData.stock = existingItem.quantity;
        } else {
            const config = ITEM_CONFIGS[itemId];
            if (!config) {
                console.error(`[InventoryManager] 物品配置不存�? ${itemId}`);
                return false;
            }

            const itemData = new ItemData(
                itemId,
                config.name,
                config.type,
                config.basePrice,
                config.wholesalePrice,
                config.iconPath,
                config.description,
                config.canRot,
                config.rotTime
            );
            itemData.stock = quantity;

            this._inventory.set(itemId, {
                itemId: itemId,
                itemData: itemData,
                quantity: quantity
            });
        }

        console.log(`[InventoryManager] 添加物品: ${itemId} x${quantity}`);
        return true;
    }

    /**
     * 从库存移除物�?     */
    public removeItem(itemId: string, quantity: number): boolean {
        if (quantity <= 0) {
            console.warn('[InventoryManager] 移除数量必须大于0');
            return false;
        }

        const inventoryItem = this._inventory.get(itemId);
        if (!inventoryItem) {
            console.warn(`[InventoryManager] 库存中没有物�? ${itemId}`);
            return false;
        }

        if (inventoryItem.quantity < quantity) {
            console.warn(`[InventoryManager] 物品数量不足: ${itemId}`);
            return false;
        }

        inventoryItem.quantity -= quantity;
        inventoryItem.itemData.stock = inventoryItem.quantity;

        // 如果数量�?,从库存中移除
        if (inventoryItem.quantity === 0) {
            this._inventory.delete(itemId);
        }

        console.log(`[InventoryManager] 移除物品: ${itemId} x${quantity}`);
        return true;
    }

    /**
     * 获取物品数量
     */
    public getItemQuantity(itemId: string): number {
        const inventoryItem = this._inventory.get(itemId);
        return inventoryItem ? inventoryItem.quantity : 0;
    }

    /**
     * 获取物品数据
     */
    public getItemData(itemId: string): ItemData | null {
        const inventoryItem = this._inventory.get(itemId);
        return inventoryItem ? inventoryItem.itemData : null;
    }

    /**
     * 检查是否有足够的物�?     */
    public hasItem(itemId: string, quantity: number): boolean {
        return this.getItemQuantity(itemId) >= quantity;
    }

    /**
     * 获取所有库存物�?     */
    public getAllItems(): InventoryItem[] {
        return Array.from(this._inventory.values());
    }

    /**
     * 获取库存已用容量
     */
    public getUsedCapacity(): number {
        let used = 0;
        this._inventory.forEach((item) => {
            used += item.quantity;
        });
        return used;
    }

    /**
     * 获取库存剩余容量
     */
    public getRemainingCapacity(): number {
        return this._capacity - this.getUsedCapacity();
    }

    /**
     * 增加背包容量
     */
    public increaseCapacity(amount: number): void {
        this._capacity += amount;
    }

    /**
     * 更新腐烂状�?(每帧调用)
     */
    public updateRotState(deltaTime: number): void {
        this._inventory.forEach((inventoryItem) => {
            const itemData = inventoryItem.itemData;
            if (itemData.canRot) {
                const isRotten = itemData.updateRot(deltaTime);
                if (isRotten) {
                    console.warn(`[InventoryManager] 物品已腐�? ${itemData.name}`);
                    // 移除腐烂的物�?                    this.removeItem(inventoryItem.itemId, inventoryItem.quantity);
                }
            }
        });
    }

    /**
     * 清空库存
     */
    public clearAll(): void {
        this._inventory.clear();
    }

    /**
     * 保存数据
     */
    public saveData(): object {
        const data: any = {};
        this._inventory.forEach((item, key) => {
            data[key] = {
                itemId: item.itemId,
                quantity: item.quantity,
                storedTime: item.itemData.storedTime
            };
        });
        return {
            inventory: data,
            capacity: this._capacity
        };
    }

    /**
     * 加载数据
     */
    public loadData(data: any): void {
        if (data.inventory) {
            this._inventory.clear();
            Object.keys(data.inventory).forEach((itemId) => {
                const itemData = data.inventory[itemId];
                this.addItem(itemId, itemData.quantity);
                const inventoryItem = this._inventory.get(itemId);
                if (inventoryItem && itemData.storedTime) {
                    inventoryItem.itemData.storedTime = itemData.storedTime;
                }
            });
        }
        if (data.capacity !== undefined) {
            this._capacity = data.capacity;
        }
    }

    /**
     * 重置数据
     */
    public reset(): void {
        this._inventory.clear();
        this._capacity = 100;
    }
}
