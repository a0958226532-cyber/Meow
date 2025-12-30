/**
 * 物品数据模型
 * 定义游戏中所有商品的属�? */

import { ItemType } from './GameEnums';

/** 物品数据�?*/
export class ItemData {
    /** 物品唯一ID */
    id: string = '';

    /** 物品名称 */
    name: string = '';

    /** 物品类型 */
    type: ItemType = ItemType.GENERAL;

    /** 基础售价 */
    basePrice: number = 0;

    /** 批发进货�?*/
    wholesalePrice: number = 0;

    /** 当前库存数量 */
    stock: number = 0;

    /** 物品图标路径 */
    iconPath: string = '';

    /** 物品描述 */
    description: string = '';

    /** 是否腐烂 (生鲜类会腐烂) */
    canRot: boolean = false;

    /** 腐烂时间 (�? */
    rotTime: number = 0;

    /** 当前已存放时�?*/
    storedTime: number = 0;

    /** 季节性价格加�?(可�? */
    seasonalPriceModifier?: Record<string, number>;

    constructor(
        id: string,
        name: string,
        type: ItemType,
        basePrice: number,
        wholesalePrice: number,
        iconPath: string = '',
        description: string = '',
        canRot: boolean = false,
        rotTime: number = 0
    ) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.basePrice = basePrice;
        this.wholesalePrice = wholesalePrice;
        this.iconPath = iconPath;
        this.description = description;
        this.canRot = canRot;
        this.rotTime = rotTime;
        this.stock = 0;
        this.storedTime = 0;
    }

    /**
     * 计算实际售价 (考虑季节性加�?
     */
    getActualPrice(season?: string): number {
        let price = this.basePrice;

        // 应用季节性价格修�?        if (season && this.seasonalPriceModifier && this.seasonalPriceModifier[season]) {
            price *= this.seasonalPriceModifier[season];
        }

        return Math.floor(price);
    }

    /**
     * 计算利润�?     */
    getProfitRate(season?: string): number {
        const cost = this.wholesalePrice;
        const revenue = this.getActualPrice(season);
        return ((revenue - cost) / cost) * 100;
    }

    /**
     * 更新腐烂状�?     * @returns 是否已腐�?     */
    updateRot(deltaTime: number): boolean {
        if (!this.canRot) return false;

        this.storedTime += deltaTime;
        return this.storedTime >= this.rotTime;
    }

    /**
     * 重置腐烂计时
     */
    resetRotTime(): void {
        this.storedTime = 0;
    }

    /**
     * 克隆物品数据
     */
    clone(): ItemData {
        const cloned = new ItemData(
            this.id,
            this.name,
            this.type,
            this.basePrice,
            this.wholesalePrice,
            this.iconPath,
            this.description,
            this.canRot,
            this.rotTime
        );
        cloned.stock = this.stock;
        cloned.storedTime = this.storedTime;
        return cloned;
    }
}
