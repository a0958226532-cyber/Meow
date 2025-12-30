/**
 * 后院场景
 * 包含田圃和鱼�? */

import { _decorator, Component, Node } from 'cc';
import { FarmSystem } from './FarmSystem';
import { FishingSystem } from './FishingSystem';

const { ccclass, property } = _decorator;

@ccclass('BackyardScene')
export class BackyardScene extends Component {
    @property(Node)
    farmNode: Node | null = null;

    @property(Node)
    fishingNode: Node | null = null;

    @property(Node)
    shopButton: Node | null = null;

    private farmSystem: FarmSystem | null = null;
    private fishingSystem: FishingSystem | null = null;

    onLoad(): void {
        if (this.farmNode) {
            this.farmSystem = this.farmNode.getComponent(FarmSystem);
        }

        if (this.fishingNode) {
            this.fishingSystem = this.fishingNode.getComponent(FishingSystem);
        }

        if (this.shopButton) {
            this.shopButton.on('click', this.returnToShop, this);
        }
    }

    private returnToShop(): void {
        console.log('[BackyardScene] 返回店铺');
        // TODO: 切换到店铺场�?    }
}
