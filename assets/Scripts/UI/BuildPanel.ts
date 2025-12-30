/**
 * 建造面板UI
 */

import { _decorator, Component, Button, Node } from 'cc';
import { ShelfType } from '../Data/GameEnums';
import { BuildSystem } from '../Game/BuildSystem';

const { ccclass, property } = _decorator;

@ccclass('BuildPanel')
export class BuildPanel extends Component {
    @property(Button)
    normalShelfButton: Button | null = null;

    @property(Button)
    fridgeButton: Button | null = null;

    @property(Button)
    warmerButton: Button | null = null;

    @property(Button)
    displayButton: Button | null = null;

    @property(Button)
    closeButton: Button | null = null;

    private buildSystem: BuildSystem | null = null;

    onLoad(): void {
        if (this.normalShelfButton) {
            this.normalShelfButton.node.on('click', () => this.selectShelfType(ShelfType.NORMAL), this);
        }

        if (this.fridgeButton) {
            this.fridgeButton.node.on('click', () => this.selectShelfType(ShelfType.FRIDGE), this);
        }

        if (this.warmerButton) {
            this.warmerButton.node.on('click', () => this.selectShelfType(ShelfType.WARMER), this);
        }

        if (this.displayButton) {
            this.displayButton.node.on('click', () => this.selectShelfType(ShelfType.DISPLAY), this);
        }

        if (this.closeButton) {
            this.closeButton.node.on('click', this.close, this);
        }

        this.node.active = false;
    }

    public open(): void {
        this.node.active = true;
    }

    public close(): void {
        this.node.active = false;
    }

    private selectShelfType(type: ShelfType): void {
        this.buildSystem = BuildSystem.instance;
        if (!this.buildSystem) return;

        this.buildSystem.startBuildMode(type);
        this.close();
    }
}
