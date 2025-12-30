/**
 * 进货系统
 * 管理批发进货功能
 */

import { _decorator, Component, Prefab, instantiate, Node } from 'cc';
import { ITEM_CONFIGS } from '../Data/ItemConfig';
import { WalletManager } from '../Managers/WalletManager';
import { InventoryManager } from '../Managers/InventoryManager';

const { ccclass, property } = _decorator;

interface PurchaseItem {
    itemId: string;
    name: string;
    wholesalePrice: number;
    quantity: number;
}

@ccclass('PurchaseSystem')
export class PurchaseSystem extends Component {
    private purchaseItems: PurchaseItem[] = [];

    onLoad(): void {
        this.initPurchaseList();
    }

    private initPurchaseList(): void {
        this.purchaseItems = [];
        Object.keys(ITEM_CONFIGS).forEach(itemId => {
            const config = ITEM_CONFIGS[itemId];
            if (config.wholesalePrice > 0) {
                this.purchaseItems.push({
                    itemId: itemId,
                    name: config.name,
                    wholesalePrice: config.wholesalePrice,
                    quantity: 0
                });
            }
        });
    }

    public purchaseItem(itemId: string, quantity: number): boolean {
        const wallet = WalletManager.instance;
        const inventory = InventoryManager.instance;

        if (!wallet || !inventory) return false;

        const config = ITEM_CONFIGS[itemId];
        if (!config) return false;

        const totalCost = config.wholesalePrice * quantity;

        if (!wallet.hasEnoughCurrency('fish_dried' as any, totalCost)) {
            console.warn('[PurchaseSystem] 小鱼干不�?);
            return false;
        }

        wallet.spendCurrency('fish_dried' as any, totalCost);
        inventory.addItem(itemId, quantity);

        console.log(`[PurchaseSystem] 进货成功: ${config.name} x${quantity}`);
        return true;
    }

    public getPurchaseList(): PurchaseItem[] {
        return this.purchaseItems;
    }

    public getAvailableItems(): PurchaseItem[] {
        return this.purchaseItems.filter(item => item.wholesalePrice > 0);
    }
}
