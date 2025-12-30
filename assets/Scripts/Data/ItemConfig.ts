/**
 * 物品配置�? * 定义游戏中所有物品的初始数据
 */

import { ItemType } from './GameEnums';
import { SeedConfig } from './PlantData';

/** 物品配置 */
export const ITEM_CONFIGS: Record<string, {
    name: string;
    type: ItemType;
    basePrice: number;
    wholesalePrice: number;
    iconPath: string;
    description: string;
    canRot: boolean;
    rotTime: number;
}> = {
    // 普通商�?    'cola': {
        name: '可乐',
        type: ItemType.GENERAL,
        basePrice: 5,
        wholesalePrice: 4,
        iconPath: 'textures/items/cola',
        description: '清爽的可�?夏天必备',
        canRot: false,
        rotTime: 0
    },
    'chips': {
        name: '薯片',
        type: ItemType.GENERAL,
        basePrice: 8,
        wholesalePrice: 6,
        iconPath: 'textures/items/chips',
        description: '脆脆的薯�?,
        canRot: false,
        rotTime: 0
    },

    // 生鲜
    'vegetable': {
        name: '蔬菜',
        type: ItemType.FRESH,
        basePrice: 10,
        wholesalePrice: 8,
        iconPath: 'textures/items/vegetable',
        description: '新鲜的蔬�?,
        canRot: true,
        rotTime: 60 // 60秒后腐烂
    },
    'wheat': {
        name: '小麦',
        type: ItemType.FRESH,
        basePrice: 15,
        wholesalePrice: 12,
        iconPath: 'textures/items/wheat',
        description: '金黄的小�?,
        canRot: true,
        rotTime: 120
    },
    'corn': {
        name: '玉米',
        type: ItemType.FRESH,
        basePrice: 12,
        wholesalePrice: 9,
        iconPath: 'textures/items/corn',
        description: '甜甜的玉�?,
        canRot: true,
        rotTime: 90
    },
    'carrot': {
        name: '萝卜',
        type: ItemType.FRESH,
        basePrice: 8,
        wholesalePrice: 5,
        iconPath: 'textures/items/carrot',
        description: '脆脆的萝�?,
        canRot: true,
        rotTime: 70
    },

    // 鱼类
    'carp': {
        name: '鲫鱼',
        type: ItemType.FISH,
        basePrice: 20,
        wholesalePrice: 15,
        iconPath: 'textures/items/carp',
        description: '普通的鲫鱼',
        canRot: true,
        rotTime: 45
    },
    'salmon': {
        name: '三文�?,
        type: ItemType.FISH,
        basePrice: 50,
        wholesalePrice: 35,
        iconPath: 'textures/items/salmon',
        description: '高级三文�?,
        canRot: true,
        rotTime: 30
    },
    'koi': {
        name: '锦鲤',
        type: ItemType.FISH,
        basePrice: 100,
        wholesalePrice: 80,
        iconPath: 'textures/items/koi',
        description: '观赏用锦�?不可食用',
        canRot: false,
        rotTime: 0
    },

    // 鲜花
    'rose': {
        name: '玫瑰',
        type: ItemType.FLOWER,
        basePrice: 30,
        wholesalePrice: 20,
        iconPath: 'textures/items/rose',
        description: '浪漫的玫�?,
        canRot: true,
        rotTime: 180
    },
    'catnip': {
        name: '猫薄�?,
        type: ItemType.FLOWER,
        basePrice: 40,
        wholesalePrice: 25,
        iconPath: 'textures/items/catnip',
        description: '猫咪的最�?,
        canRot: true,
        rotTime: 150
    },
    'baby_breath': {
        name: '满天�?,
        type: ItemType.FLOWER,
        basePrice: 25,
        wholesalePrice: 18,
        iconPath: 'textures/items/baby_breath',
        description: '小巧的满天星',
        canRot: true,
        rotTime: 160
    },

    // 烹饪成品
    'sandwich': {
        name: '三明�?,
        type: ItemType.COOKED,
        basePrice: 25,
        wholesalePrice: 0,
        iconPath: 'textures/items/sandwich',
        description: '美味的自制三明治',
        canRot: true,
        rotTime: 120
    },
    'stargazy_pie': {
        name: '仰望星空�?,
        type: ItemType.COOKED,
        basePrice: 80,
        wholesalePrice: 0,
        iconPath: 'textures/items/stargazy_pie',
        description: '神秘的传统料�?,
        canRot: true,
        rotTime: 180
    },

    // 种子
    'carrot_seed': {
        name: '萝卜种子',
        type: ItemType.SEED,
        basePrice: 1,
        wholesalePrice: 0,
        iconPath: 'textures/items/carrot_seed',
        description: '萝卜的种�?,
        canRot: false,
        rotTime: 0
    },
    'wheat_seed': {
        name: '小麦种子',
        type: ItemType.SEED,
        basePrice: 2,
        wholesalePrice: 0,
        iconPath: 'textures/items/wheat_seed',
        description: '小麦的种�?,
        canRot: false,
        rotTime: 0
    },
    'corn_seed': {
        name: '玉米种子',
        type: ItemType.SEED,
        basePrice: 2,
        wholesalePrice: 0,
        iconPath: 'textures/items/corn_seed',
        description: '玉米的种�?,
        canRot: false,
        rotTime: 0
    },
    'rose_seed': {
        name: '玫瑰种子',
        type: ItemType.SEED,
        basePrice: 5,
        wholesalePrice: 0,
        iconPath: 'textures/items/rose_seed',
        description: '玫瑰的种�?,
        canRot: false,
        rotTime: 0
    }
};

/** 种子配置�?*/
export const SEED_CONFIGS: Record<string, SeedConfig> = {
    'carrot_seed': {
        id: 'carrot_seed',
        name: '萝卜种子',
        productId: 'carrot',
        productName: '萝卜',
        growthTime: 30, // 30秒成�?        seedCost: 1,
        productPrice: 8,
        productType: ItemType.FRESH,
        iconPath: 'textures/items/carrot_seed'
    },
    'wheat_seed': {
        id: 'wheat_seed',
        name: '小麦种子',
        productId: 'wheat',
        productName: '小麦',
        growthTime: 45,
        seedCost: 2,
        productPrice: 15,
        productType: ItemType.FRESH,
        iconPath: 'textures/items/wheat_seed'
    },
    'corn_seed': {
        id: 'corn_seed',
        name: '玉米种子',
        productId: 'corn',
        productName: '玉米',
        growthTime: 40,
        seedCost: 2,
        productPrice: 12,
        productType: ItemType.FRESH,
        iconPath: 'textures/items/corn_seed'
    },
    'rose_seed': {
        id: 'rose_seed',
        name: '玫瑰种子',
        productId: 'rose',
        productName: '玫瑰',
        growthTime: 60,
        seedCost: 5,
        productPrice: 30,
        productType: ItemType.FLOWER,
        iconPath: 'textures/items/rose_seed'
    },
    'catnip_seed': {
        id: 'catnip_seed',
        name: '猫薄荷种�?,
        productId: 'catnip',
        productName: '猫薄�?,
        growthTime: 50,
        seedCost: 8,
        productPrice: 40,
        productType: ItemType.FLOWER,
        iconPath: 'textures/items/catnip_seed'
    }
};

/** 烹饪配方 */
export const RECIPE_CONFIGS: Record<string, {
    name: string;
    productId: string;
    ingredients: Array<{ itemId: string; quantity: number }>;
    cookingTime: number;
}> = {
    'sandwich': {
        name: '三明�?,
        productId: 'sandwich',
        ingredients: [
            { itemId: 'wheat', quantity: 2 },
            { itemId: 'vegetable', quantity: 1 }
        ],
        cookingTime: 10
    },
    'stargazy_pie': {
        name: '仰望星空�?,
        productId: 'stargazy_pie',
        ingredients: [
            { itemId: 'wheat', quantity: 3 },
            { itemId: 'salmon', quantity: 1 }
        ],
        cookingTime: 30
    }
};
