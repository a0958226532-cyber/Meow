/**
 * 游戏核心枚举定义
 * 定义游戏中所有类型、状态和分类
 */

/** 物品类型 */
export enum ItemType {
    /** 普通商�?- 可放置在普通货�?*/
    GENERAL = 'general',
    /** 生鲜 - 需要冷鲜柜 */
    FRESH = 'fresh',
    /** 烹饪成品 - 需要保温柜 */
    COOKED = 'cooked',
    /** 鲜花 - 需要展品柜 */
    FLOWER = 'flower',
    /** 种子 */
    SEED = 'seed',
    /** 鱼类 */
    FISH = 'fish'
}

/** 货架类型 */
export enum ShelfType {
    /** 普通货�?- 只能放百�?*/
    NORMAL = 'normal',
    /** 冷鲜�?- 只能放生�?*/
    FRIDGE = 'fridge',
    /** 保温�?- 只能放烹饪成�?*/
    WARMER = 'warmer',
    /** 展品�?- 只能放鲜�?*/
    DISPLAY = 'display'
}

/** 顾客类型 */
export enum CustomerType {
    /** 流浪橘猫 - 普通顾�?*/
    STRAY_ORANGE = 'stray_orange',
    /** 主妇三花 - 精明顾客 */
    HOUSEWIFE_CALICO = 'housewife_calico',
    /** 富二代布�?- 土豪顾客 */
    RICH_RAGDOLL = 'rich_ragdoll',
    /** 探店博主 - 特殊顾客 */
    BLOGGER = 'blogger'
}

/** 店铺等级 */
export enum ShopLevel {
    /** 路边�?*/
    STREET_STALL = 1,
    /** 小卖�?*/
    SMALL_SHOP = 2,
    /** 便利�?*/
    CONVENIENCE_STORE = 3,
    /** 百货超市 */
    SUPERMARKET = 4
}

/** 顾客状�?*/
export enum CustomerState {
    /** 进店�?*/
    ENTERING = 'entering',
    /** 寻找商品 */
    SEARCHING = 'searching',
    /** 前往货架 */
    MOVING_TO_SHELF = 'moving_to_shelf',
    /** 拿取商品 */
    TAKING_ITEM = 'taking_item',
    /** 前往收银�?*/
    MOVING_TO_COUNTER = 'moving_to_counter',
    /** 排队�?*/
    QUEUING = 'queuing',
    /** 结账�?*/
    PAYING = 'paying',
    /** 离店�?*/
    LEAVING = 'leaving',
    /** 生气离开 */
    ANGRY_LEAVING = 'angry_leaving'
}

/** 种植状�?*/
export enum PlantState {
    /** 种植�?*/
    PLANTED = 'planted',
    /** 生长�?*/
    GROWING = 'growing',
    /** 成熟 */
    MATURE = 'mature',
    /** 枯萎 */
    WITHERED = 'withered'
}

/** 季节 */
export enum Season {
    /** 春季 */
    SPRING = 'spring',
    /** 夏季 */
    SUMMER = 'summer',
    /** 秋季 */
    AUTUMN = 'autumn',
    /** 冬季 */
    WINTER = 'winter'
}
