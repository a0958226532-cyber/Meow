/**
 * 钓鱼QTE小游�? */

import { _decorator, Component, Node, Sprite, UITransform, input, Input, EventMouse, Vec3 } from 'cc';
import { FishingSystem } from './FishingSystem';

const { ccclass, property } = _decorator;

@ccclass('FishingMiniGame')
export class FishingMiniGame extends Component {
    @property(Node)
    targetZone: Node | null = null;

    @property(Node)
    indicator: Node | null = null;

    @property(Node)
    powerBar: Node | null = null;

    private fishingSystem: FishingSystem | null = null;
    private isActive: boolean = false;
    private power: number = 0;
    private powerDirection: number = 1;
    private targetMin: number = 40;
    private targetMax: number = 60;

    onLoad(): void {
        this.node.active = false;
    }

    public startMiniGame(fishingSystem: FishingSystem): void {
        this.fishingSystem = fishingSystem;
        this.isActive = true;
        this.power = 0;
        this.node.active = true;

        input.on(Input.EventType.MOUSE_UP, this.onMouseUp, this);
    }

    public endMiniGame(): void {
        this.isActive = false;
        this.node.active = false;
        input.off(Input.EventType.MOUSE_UP, this.onMouseUp, this);
    }

    update(deltaTime: number): void {
        if (!this.isActive) return;

        // 更新力度�?        this.power += this.powerDirection * 100 * deltaTime;

        if (this.power >= 100) {
            this.power = 100;
            this.powerDirection = -1;
        } else if (this.power <= 0) {
            this.power = 0;
            this.powerDirection = 1;
        }

        // 更新显示
        if (this.indicator) {
            const transform = this.indicator.getComponent(UITransform);
            if (transform) {
                const width = 300;
                const x = (this.power / 100) * width - width / 2;
                this.indicator.setPosition(new Vec3(x, 0, 0));
            }
        }
    }

    private onMouseUp(): void {
        if (!this.isActive || !this.fishingSystem) return;

        const success = this.power >= this.targetMin && this.power <= this.targetMax;
        this.fishingSystem.reelIn(success);
        this.endMiniGame();
    }
}
