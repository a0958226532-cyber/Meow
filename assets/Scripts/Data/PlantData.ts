/**
 * 种植数据模型
 * 定义田圃中的作物信息
 */

import { PlantState, ItemType } from './GameEnums';

/** 种子配置 */
export interface SeedConfig {
    /** 种子ID */
    id: string;
    /** 种子名称 */
    name: string;
    /** 产物ID */
    productId: string;
    /** 产物名称 */
    productName: string;
    /** 生长周期 (�? */
    growthTime: number;
    /** 种子成本 */
    seedCost: number;
    /** 产物售价 */
    productPrice: number;
    /** 产物类型 */
    productType: ItemType;
    /** 图标路径 */
    iconPath: string;
}

/** 种植数据�?*/
export class PlantData {
    /** 种植槽唯一ID */
    id: string = '';

    /** 种子配置 */
    seedConfig: SeedConfig | null = null;

    /** 种植状�?*/
    state: PlantState = PlantState.PLANTED;

    /** 当前生长进度 (0-1) */
    growthProgress: number = 0;

    /** 种植时间 */
    plantedTime: number = 0;

    /** 是否需要浇�?*/
    needWater: boolean = true;

    /** 网格位置 X */
    gridX: number = 0;

    /** 网格位置 Y */
    gridY: number = 0;

    constructor(id: string, gridX: number, gridY: number) {
        this.id = id;
        this.gridX = gridX;
        this.gridY = gridY;
    }

    /**
     * 种植种子
     */
    plant(seedConfig: SeedConfig): void {
        this.seedConfig = seedConfig;
        this.state = PlantState.PLANTED;
        this.growthProgress = 0;
        this.plantedTime = Date.now();
        this.needWater = true;
    }

    /**
     * 浇水
     */
    water(): void {
        this.needWater = false;
        if (this.state === PlantState.PLANTED) {
            this.state = PlantState.GROWING;
        }
    }

    /**
     * 更新生长
     * @param deltaTime 经过的时�?�?
     * @returns 是否成熟
     */
    updateGrowth(deltaTime: number): boolean {
        if (!this.seedConfig) return false;
        if (this.state !== PlantState.GROWING) return false;
        if (this.needWater) return false;

        // 计算生长增量
        const growthIncrement = deltaTime / this.seedConfig.growthTime;
        this.growthProgress += growthIncrement;

        // 检查是否成�?        if (this.growthProgress >= 1) {
            this.growthProgress = 1;
            this.state = PlantState.MATURE;
            return true;
        }

        return false;
    }

    /**
     * 收获
     * @returns 产物ID,如果未成熟返回null
     */
    harvest(): string | null {
        if (this.state !== PlantState.MATURE || !this.seedConfig) {
            return null;
        }

        const productId = this.seedConfig.productId;
        this.clear();
        return productId;
    }

    /**
     * 清空种植�?     */
    clear(): void {
        this.seedConfig = null;
        this.state = PlantState.PLANTED;
        this.growthProgress = 0;
        this.plantedTime = 0;
        this.needWater = true;
    }

    /**
     * 是否可以收获
     */
    canHarvest(): boolean {
        return this.state === PlantState.MATURE;
    }

    /**
     * 获取剩余生长时间 (�?
     */
    getRemainingTime(): number {
        if (!this.seedConfig) return 0;
        const remaining = (1 - this.growthProgress) * this.seedConfig.growthTime;
        return Math.max(0, remaining);
    }

    /**
     * 获取生长百分�?(0-100)
     */
    getGrowthPercentage(): number {
        return Math.floor(this.growthProgress * 100);
    }
}
