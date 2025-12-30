/**
 * 货架数据模型
 * 定义货架的属性和存储的商�? */

import { ShelfType, ItemType } from './GameEnums';

/** 货架上的商品槽位 */
export interface ShelfSlot {
    /** 物品ID */
    itemId: string;
    /** 当前数量 */
    quantity: number;
    /** 最大容�?*/
    maxCapacity: number;
}

/** 货架数据�?*/
export class ShelfData {
    /** 货架唯一ID */
    id: string = '';

    /** 货架类型 */
    type: ShelfType = ShelfType.NORMAL;

    /** 货架名称 */
    name: string = '';

    /** 网格位置 X */
    gridX: number = 0;

    /** 网格位置 Y */
    gridY: number = 0;

    /** 宽度 (占几个格�? */
    width: number = 1;

    /** 高度 (占几个格�? */
    height: number = 1;

    /** 商槽位列�?*/
    slots: ShelfSlot[] = [];

    /** 总容�?*/
    totalCapacity: number = 20;

    /** 货架图标路径 */
    iconPath: string = '';

    /** 建造成�?*/
    buildCost: number = 100;

    constructor(
        id: string,
        type: ShelfType,
        gridX: number,
        gridY: number,
        capacity: number = 20
    ) {
        this.id = id;
        this.type = type;
        this.gridX = gridX;
        this.gridY = gridY;
        this.totalCapacity = capacity;
        this.name = this.getShelfTypeName(type);
        this.slots = [];
    }

    /**
     * 获取货架类型名称
     */
    private getShelfTypeName(type: ShelfType): string {
        const names: Record<ShelfType, string> = {
            [ShelfType.NORMAL]: '普通货�?,
            [ShelfType.FRIDGE]: '冷鲜�?,
            [ShelfType.WARMER]: '保温�?,
            [ShelfType.DISPLAY]: '展品�?
        };
        return names[type];
    }

    /**
     * 检查是否可以放置该物品类型
     */
    canPlaceItem(itemType: ItemType): boolean {
        const compatibility: Record<ShelfType, ItemType[]> = {
            [ShelfType.NORMAL]: [ItemType.GENERAL],
            [ShelfType.FRIDGE]: [ItemType.FRESH, ItemType.FISH],
            [ShelfType.WARMER]: [ItemType.COOKED],
            [ShelfType.DISPLAY]: [ItemType.FLOWER]
        };
        return compatibility[this.type].indexOf(itemType) >= 0;
    }

    /**
     * 添加物品到货�?     */
    addItem(itemId: string, quantity: number): boolean {
        // 检查是否有该物品的槽位
        let existingSlot = this.slots.find(slot => slot.itemId === itemId);

        // 检查容�?        const currentQuantity = existingSlot ? existingSlot.quantity : 0;
        if (currentQuantity + quantity > this.totalCapacity) {
            return false;
        }

        // 如果槽位不存�?创建新槽�?        if (!existingSlot) {
            existingSlot = {
                itemId: itemId,
                quantity: 0,
                maxCapacity: this.totalCapacity
            };
            this.slots.push(existingSlot);
        }

        existingSlot.quantity += quantity;
        return true;
    }

    /**
     * 从货架取出物�?     */
    removeItem(itemId: string, quantity: number): boolean {
        const slot = this.slots.find(s => s.itemId === itemId);
        if (!slot || slot.quantity < quantity) {
            return false;
        }

        slot.quantity -= quantity;

        // 如果数量�?,移除槽位
        if (slot.quantity === 0) {
            this.slots = this.slots.filter(s => s.itemId !== itemId);
        }

        return true;
    }

    /**
     * 获取物品当前数量
     */
    getItemQuantity(itemId: string): number {
        const slot = this.slots.find(s => s.itemId === itemId);
        return slot ? slot.quantity : 0;
    }

    /**
     * 获取货架已用容量
     */
    getUsedCapacity(): number {
        return this.slots.reduce((sum, slot) => sum + slot.quantity, 0);
    }

    /**
     * 获取货架剩余容量
     */
    getRemainingCapacity(): number {
        return this.totalCapacity - this.getUsedCapacity();
    }

    /**
     * 货架是否已满
     */
    isFull(): boolean {
        return this.getUsedCapacity() >= this.totalCapacity;
    }

    /**
     * 货架是否为空
     */
    isEmpty(): boolean {
        return this.slots.length === 0;
    }

    /**
     * 获取所有物品列�?     */
    getAllItems(): Array<{ itemId: string; quantity: number }> {
        return this.slots.map(slot => ({
            itemId: slot.itemId,
            quantity: slot.quantity
        }));
    }

    /**
     * 清空货架
     */
    clearAll(): void {
        this.slots = [];
    }
}
