/**
 * 顾客数据模型
 * 定义顾客类型及其行为特征
 */

import { CustomerType, ItemType } from './GameEnums';

/** 顾客偏好配置 */
export interface CustomerPreference {
    /** 喜欢的物品类�?*/
    preferredTypes: ItemType[];
    /** 购买力系�?(0.5 = �? 2.0 = 富豪) */
    purchasingPower: number;
    /** 耐心值系�?(0.5 = 没耐心, 1.5 = 很有耐心) */
    patienceMultiplier: number;
    /** 是否看价�?(true = 只买便宜/性价比高�? */
    priceSensitive: boolean;
    /** 购买数量范围 */
    purchaseRange: [number, number];
}

/** 顾客数据�?*/
export class CustomerData {
    /** 顾客唯一ID */
    id: string = '';

    /** 顾客类型 */
    type: CustomerType = CustomerType.STRAY_ORANGE;

    /** 显示名称 */
    name: string = '';

    /** 当前耐心�?(0-100) */
    patience: number = 100;

    /** 最大耐心�?*/
    maxPatience: number = 100;

    /** 当前金币 (用于购买) */
    money: number = 0;

    /** 购物清单 (想买的物品ID列表) */
    shoppingList: string[] = [];

    /** 已购买的物品 */
    purchasedItems: string[] = [];

    /** 当前状�?*/
    currentState: string = '';

    /** 移动速度 */
    moveSpeed: number = 150;

    /** 顾客图标路径 */
    iconPath: string = '';

    constructor(type: CustomerType) {
        this.type = type;
        this.applyTypeConfig(type);
    }

    /**
     * 根据顾客类型应用配置
     */
    private applyTypeConfig(type: CustomerType): void {
        const configs: Record<CustomerType, CustomerPreference> = {
            [CustomerType.STRAY_ORANGE]: {
                preferredTypes: [ItemType.GENERAL],
                purchasingPower: 0.5,
                patienceMultiplier: 1.0,
                priceSensitive: true,
                purchaseRange: [1, 2]
            },
            [CustomerType.HOUSEWIFE_CALICO]: {
                preferredTypes: [ItemType.FRESH],
                purchasingPower: 1.0,
                patienceMultiplier: 1.5,
                priceSensitive: true,
                purchaseRange: [2, 4]
            },
            [CustomerType.RICH_RAGDOLL]: {
                preferredTypes: [ItemType.FLOWER, ItemType.FISH, ItemType.COOKED],
                purchasingPower: 2.0,
                patienceMultiplier: 0.5,
                priceSensitive: false,
                purchaseRange: [3, 5]
            },
            [CustomerType.BLOGGER]: {
                preferredTypes: [ItemType.COOKED, ItemType.FLOWER],
                purchasingPower: 1.5,
                patienceMultiplier: 0.8,
                priceSensitive: false,
                purchaseRange: [1, 3]
            }
        };

        const config = configs[type];
        this.money = 100 * config.purchasingPower;
        this.maxPatience = 100 * config.patienceMultiplier;
        this.patience = this.maxPatience;
        this.name = this.getTypeName(type);
    }

    /**
     * 获取顾客类型名称
     */
    private getTypeName(type: CustomerType): string {
        const names: Record<CustomerType, string> = {
            [CustomerType.STRAY_ORANGE]: '流浪橘猫',
            [CustomerType.HOUSEWIFE_CALICO]: '主妇三花',
            [CustomerType.RICH_RAGDOLL]: '富二代布�?,
            [CustomerType.BLOGGER]: '探店博主'
        };
        return names[type];
    }

    /**
     * 减少耐心�?     */
    decreasePatience(amount: number): void {
        this.patience = Math.max(0, this.patience - amount);
    }

    /**
     * 是否耐心已耗尽
     */
    isOutOfPatience(): boolean {
        return this.patience <= 0;
    }

    /**
     * 重置耐心�?     */
    resetPatience(): void {
        this.patience = this.maxPatience;
    }

    /**
     * 添加物品到购物清�?     */
    addToShoppingList(itemId: string): void {
        if (this.shoppingList.indexOf(itemId) < 0) {
            this.shoppingList.push(itemId);
        }
    }

    /**
     * 清空购物清单
     */
    clearShoppingList(): void {
        this.shoppingList = [];
    }

    /**
     * 是否完成购物
     */
    isShoppingComplete(): boolean {
        return this.shoppingList.length === 0;
    }
}
