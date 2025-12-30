/**
 * 作物控制�? */

import { _decorator, Component, Sprite, Label } from 'cc';
import { PlantData, PlantState } from '../Data/PlantData';

const { ccclass, property } = _decorator;

@ccclass('PlantController')
export class PlantController extends Component {
    private plantData: PlantData | null = null;

    @property(Sprite)
    plantSprite: Sprite | null = null;

    @property(Label)
    progressLabel: Label | null = null;

    public initPlant(plantData: PlantData): void {
        this.plantData = plantData;
        this.updateDisplay();
    }

    update(deltaTime: number): void {
        if (!this.plantData) return;
        this.updateDisplay();
    }

    private updateDisplay(): void {
        if (!this.plantData || !this.progressLabel) return;

        const percentage = this.plantData.getGrowthPercentage();
        this.progressLabel.string = `${percentage}%`;

        // TODO: 根据生长阶段更新显示
    }

    public getPlantData(): PlantData | null {
        return this.plantData;
    }
}
