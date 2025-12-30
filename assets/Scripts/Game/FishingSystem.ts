/**
 * 鱼塘钓鱼系统
 */

import { _decorator, Component, Node } from 'cc';
import { WalletManager } from '../Managers/WalletManager';
import { InventoryManager } from '../Managers/InventoryManager';
import { ITEM_CONFIGS } from '../Data/ItemConfig';

const { ccclass, property } = _decorator;

export enum FishType {
    CARP = 'carp',
    SALMON = 'salmon',
    KOI = 'koi'
}

interface FishingResult {
    fishType: FishType;
    success: boolean;
    quality: number;
}

@ccclass('FishingSystem')
export class FishingSystem extends Component {
    private isFishing: boolean = false;
    private fishingProgress: number = 0;
    private maxFishingTime: number = 5;

    public startFishing(): void {
        if (this.isFishing) {
            console.warn('[FishingSystem] 正在钓鱼�?);
            return;
        }

        this.isFishing = true;
        this.fishingProgress = 0;
        console.log('[FishingSystem] 开始钓�?);
    }

    public cancelFishing(): void {
        this.isFishing = false;
        this.fishingProgress = 0;
        console.log('[FishingSystem] 取消钓鱼');
    }

    public reelIn(success: boolean): FishingResult | null {
        if (!this.isFishing) return null;

        this.isFishing = false;

        if (!success) {
            console.log('[FishingSystem] 钓鱼失败');
            return null;
        }

        const fishType = this.getRandomFish();
        const quality = Math.random();

        const result: FishingResult = {
            fishType: fishType,
            success: true,
            quality: quality
        };

        // 添加到库�?        const inventory = InventoryManager.instance;
        if (inventory) {
            inventory.addItem(fishType, 1);
        }

        console.log(`[FishingSystem] 钓到: ${fishType}`);
        return result;
    }

    private getRandomFish(): FishType {
        const rand = Math.random();

        if (rand < 0.6) {
            return FishType.CARP;
        } else if (rand < 0.9) {
            return FishType.SALMON;
        } else {
            return FishType.KOI;
        }
    }

    public getFishingProgress(): number {
        return this.fishingProgress;
    }

    public isCurrentlyFishing(): boolean {
        return this.isFishing;
    }

    update(deltaTime: number): void {
        if (!this.isFishing) return;

        this.fishingProgress += deltaTime;

        if (this.fishingProgress >= this.maxFishingTime) {
            console.log('[FishingSystem] 鱼上钩了!');
            // TODO: 触发QTE
        }
    }

    public getFishPrice(fishType: FishType): number {
        const config = ITEM_CONFIGS[fishType];
        return config ? config.basePrice : 0;
    }

    public getFishName(fishType: FishType): string {
        const config = ITEM_CONFIGS[fishType];
        return config ? config.name : '未知鱼类';
    }
}
