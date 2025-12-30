/**
 * 货架控制�? * 控制单个货架的行为和交互
 */

import { _decorator, Component, Node, Sprite, Label, UITransform } from 'cc';
import { ShelfData, ShelfSlot } from '../Data/ShelfData';
import { ShelfType } from '../Data/GameEnums';
import { ItemType } from '../Data/GameEnums';

const { ccclass, property } = _decorator;

@ccclass('ShelfController')
export class ShelfController extends Component {
    /** 货架数据 */
    private shelfData: ShelfData | null = null;

    /** 货架显示名称 */
    @property(Label)
    nameLabel: Label | null = null;

    /** 容量显示标签 */
    @property(Label)
    capacityLabel: Label | null = null;

    /** 是否被选中 */
    private isSelected: boolean = false;

    onLoad(): void {
        console.log('[ShelfController] 货架加载');
    }

    start(): void {
        this.updateDisplay();
    }

    /**
     * 初始化货�?     */
    public initShelf(shelfData: ShelfData): void {
        this.shelfData = shelfData;
        this.updateDisplay();
    }

    /**
     * 添加物品到货�?     */
    public addItem(itemId: string, quantity: number): boolean {
        if (!this.shelfData) return false;

        const success = this.shelfData.addItem(itemId, quantity);
        if (success) {
            this.updateDisplay();
            console.log(`[ShelfController] 添加物品: ${itemId} x${quantity}`);
        }

        return success;
    }

    /**
     * 从货架取出物�?     */
    public removeItem(itemId: string, quantity: number): boolean {
        if (!this.shelfData) return false;

        const success = this.shelfData.removeItem(itemId, quantity);
        if (success) {
            this.updateDisplay();
            console.log(`[ShelfController] 取出物品: ${itemId} x${quantity}`);
        }

        return success;
    }

    /**
     * 顾客购买物品
     */
    public customerBuyItem(itemId: string, quantity: number): boolean {
        if (!this.shelfData) return false;

        // 检查是否有足够的物�?        if (this.shelfData.getItemQuantity(itemId) < quantity) {
            return false;
        }

        // 取出物品
        return this.removeItem(itemId, quantity);
    }

    /**
     * 获取货架数据
     */
    public getShelfData(): ShelfData | null {
        return this.shelfData;
    }

    /**
     * 更新显示
     */
    private updateDisplay(): void {
        if (!this.shelfData) return;

        // 更新名称
        if (this.nameLabel) {
            this.nameLabel.string = this.shelfData.name;
        }

        // 更新容量显示
        if (this.capacityLabel) {
            const used = this.shelfData.getUsedCapacity();
            const total = this.shelfData.totalCapacity;
            this.capacityLabel.string = `${used}/${total}`;
        }
    }

    /**
     * 选择货架
     */
    public select(): void {
        this.isSelected = true;
        // TODO: 显示选中效果
        console.log(`[ShelfController] 选中货架: ${this.shelfData?.name}`);
    }

    /**
     * 取消选择
     */
    public deselect(): void {
        this.isSelected = false;
        // TODO: 隐藏选中效果
        console.log(`[ShelfController] 取消选择货架: ${this.shelfData?.name}`);
    }

    /**
     * 检查是否可以放置该物品类型
     */
    public canPlaceItem(itemType: ItemType): boolean {
        if (!this.shelfData) return false;
        return this.shelfData.canPlaceItem(itemType);
    }

    /**
     * 获取所有物�?     */
    public getAllItems(): Array<{ itemId: string; quantity: number }> {
        if (!this.shelfData) return [];
        return this.shelfData.getAllItems();
    }

    /**
     * 货架是否为空
     */
    public isEmpty(): boolean {
        if (!this.shelfData) return true;
        return this.shelfData.isEmpty();
    }

    /**
     * 货架是否已满
     */
    public isFull(): boolean {
        if (!this.shelfData) return true;
        return this.shelfData.isFull();
    }

    /**
     * 获取剩余容量
     */
    public getRemainingCapacity(): number {
        if (!this.shelfData) return 0;
        return this.shelfData.getRemainingCapacity();
    }

    /**
     * 清空货架
     */
    public clearAll(): void {
        if (!this.shelfData) return;
        this.shelfData.clearAll();
        this.updateDisplay();
    }

    /**
     * 每帧更新 (处理腐烂�?
     */
    update(deltaTime: number): void {
        // TODO: 处理物品腐烂
    }
}
