/**
 * 游戏核心常量配置
 * 包含数值、经济系统、升级条件等
 */

import { ShopLevel, ShelfType, ItemType } from './GameEnums';

/** 货币类型 */
export enum CurrencyType {
    /** 小鱼�?- 基础货币 */
    FISH_DRIED = 'fish_dried',
    /** 猫薄荷勋�?- 高级货币 */
    CATNIP_MEDAL = 'catnip_medal'
}

/** 店铺等级配置 */
export const SHOP_LEVEL_CONFIG = {
    [ShopLevel.STREET_STALL]: {
        name: '路边�?,
        maxShelves: 2,
        unlockDesc: '初始等级',
        upgradeCost: 0,
        upgradeReputation: 0
    },
    [ShopLevel.SMALL_SHOP]: {
        name: '小卖�?,
        maxShelves: 5,
        unlockDesc: '解锁冰柜、小麦种�?,
        upgradeCost: 500,
        upgradeReputation: 0
    },
    [ShopLevel.CONVENIENCE_STORE]: {
        name: '便利�?,
        maxShelves: 10,
        unlockDesc: '解锁鱼塘、三明治食谱',
        upgradeCost: 2000,
        upgradeReputation: 100
    },
    [ShopLevel.SUPERMARKET]: {
        name: '百货超市',
        maxShelves: 20,
        unlockDesc: '解锁花园、贵妇猫客人',
        upgradeCost: 10000,
        upgradeReputation: 500
    }
};
/** 店铺等级配置 */
/** 货架与物品兼容�?*/
/** 货架与物品兼容�?*/
export const SHELF_COMPATIBILITY: Record<ShelfType, ItemType[]> = {
    [ShelfType.NORMAL]: [ItemType.GENERAL],
    [ShelfType.FRIDGE]: [ItemType.FRESH, ItemType.FISH],
    [ShelfType.WARMER]: [ItemType.COOKED],
    [ShelfType.DISPLAY]: [ItemType.FLOWER]
};

/** 顾客基础配置 */
export const CUSTOMER_BASE_CONFIG = {
    /** 基础耐心�?*/
    BASE_PATIENCE: 100,
    /** 排队每秒消耗的耐心 */
    QUEUE_PATIENCE_DECAY: 2,
    /** 寻找商品超时时间(�? */
    SEARCH_TIMEOUT: 10,
    /** 移动速度 */
    MOVE_SPEED: 150
};

/** 经济系统常量 */
export const ECONOMY_CONFIG = {
    /** 批发进货基础利润�?(20%) */
    WHOLESALE_PROFIT_RATE: 0.2,
    /** 自种基础利润�?(50%) */
    FARMING_PROFIT_RATE: 0.5,
    /** 烹饪价值加�?(成品的售价是原材料总和�?.5�? */
    COOKING_VALUE_MULTIPLIER: 1.5,
    /** 初始金币 */
    INITIAL_FISH_DRIED: 1000,
    /** 初始声望 */
    INITIAL_REPUTATION: 0
};

/** 季节性价格浮动系�?*/
export const SEASONAL_PRICE_MODIFIER = {
    // 冬天卖冰�?- 价格降低20%
    'winter-ice_cream': 0.8,
    // 夏天卖西�?- 价格提高20%
    'summer-watermelon': 1.2
};

/** 网格配置 */
export const GRID_CONFIG = {
    /** 网格大小 */
    CELL_SIZE: 64,
    /** 店铺初始网格宽度 */
    SHOP_GRID_WIDTH: 10,
    /** 店铺初始网格高度 */
    SHOP_GRID_HEIGHT: 10
};

/** 场景名称 */
export const SCENE_NAMES = {
    /** 主场�?- 店铺 */
    SHOP: 'ShopScene',
    /** 后院 - 田圃和鱼�?*/
    BACKYARD: 'BackyardScene'
};

/** 游戏事件名称 */
export const GAME_EVENTS = {
    /** 金币变化 */
    CURRENCY_CHANGED: 'currency_changed',
    /** 声望变化 */
    REPUTATION_CHANGED: 'reputation_changed',
    /** 升级 */
    LEVEL_UP: 'level_up',
    /** 商品售出 */
    ITEM_SOLD: 'item_sold',
    /** 顾客进店 */
    CUSTOMER_ENTER: 'customer_enter',
    /** 顾客离店 */
    CUSTOMER_LEAVE: 'customer_leave',
    /** 货架放置 */
    SHELF_PLACED: 'shelf_placed',
    /** 种植完成 */
    PLANT_HARVESTED: 'plant_harvested'
};
