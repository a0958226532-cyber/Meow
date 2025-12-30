/**
 * 田圃种植系统
 * 管理田圃中的作物种植
 */

import { _decorator, Component, Node, Prefab, instantiate } from 'cc';
import { PlantData, PlantState, SeedConfig } from '../Data/PlantData';
import { SEED_CONFIGS } from '../Data/ItemConfig';
import { WalletManager } from '../Managers/WalletManager';
import { InventoryManager } from '../Managers/InventoryManager';
import { GridManager } from './GridManager';

const { ccclass, property } = _decorator;

@ccclass('FarmSystem')
export class FarmSystem extends Component {
    @property(Node)
    farmContainer: Node | null = null;

    @property(Prefab)
    plantPrefab: Prefab | null = null;

    private plants: Map<string, PlantData> = new Map();
    private gridWidth: number = 8;
    private gridHeight: number = 8;
    private cellSize: number = 64;

    onLoad(): void {
        this.initFarm();
    }

    private initFarm(): void {
        this.plants.clear();
        console.log('[FarmSystem] 田圃初始化完�?);
    }

    public plantSeed(gridX: number, gridY: number, seedId: string): boolean {
        const wallet = WalletManager.instance;

        if (!wallet) return false;

        const seedConfig = SEED_CONFIGS[seedId];
        if (!seedConfig) {
            console.warn('[FarmSystem] 种子不存�?);
            return false;
        }

        const plantId = `plant_${gridX}_${gridY}`;
        if (this.plants.has(plantId)) {
            console.warn('[FarmSystem] 该位置已有作�?);
            return false;
        }

        if (!wallet.hasEnoughCurrency('fish_dried' as any, seedConfig.seedCost)) {
            console.warn('[FarmSystem] 小鱼干不�?);
            return false;
        }

        wallet.spendCurrency('fish_dried' as any, seedConfig.seedCost);

        const plant = new PlantData(plantId, gridX, gridY);
        plant.plant(seedConfig);
        this.plants.set(plantId, plant);

        console.log(`[FarmSystem] 种植成功: ${seedConfig.name} at (${gridX}, ${gridY})`);
        return true;
    }

    public waterPlant(gridX: number, gridY: number): boolean {
        const plantId = `plant_${gridX}_${gridY}`;
        const plant = this.plants.get(plantId);

        if (!plant) {
            console.warn('[FarmSystem] 该位置没有作�?);
            return false;
        }

        plant.water();
        console.log(`[FarmSystem] 浇水: (${gridX}, ${gridY})`);
        return true;
    }

    public harvestPlant(gridX: number, gridY: number): boolean {
        const plantId = `plant_${gridX}_${gridY}`;
        const plant = this.plants.get(plantId);

        if (!plant) {
            console.warn('[FarmSystem] 该位置没有作�?);
            return false;
        }

        if (!plant.canHarvest()) {
            console.warn('[FarmSystem] 作物尚未成熟');
            return false;
        }

        const productId = plant.harvest();
        if (!productId) return false;

        const inventory = InventoryManager.instance;
        if (!inventory) return false;

        inventory.addItem(productId, 1);

        const seedConfig = plant.seedConfig;
        console.log(`[FarmSystem] 收获成功: ${seedConfig?.productName}`);

        this.plants.delete(plantId);
        return true;
    }

    update(deltaTime: number): void {
        this.plants.forEach((plant) => {
            if (plant.state === PlantState.GROWING) {
                const isMature = plant.updateGrowth(deltaTime);
                if (isMature) {
                    console.log(`[FarmSystem] 作物成熟: ${plant.seedConfig?.productName}`);
                }
            }
        });
    }

    public getPlantAt(gridX: number, gridY: number): PlantData | null {
        const plantId = `plant_${gridX}_${gridY}`;
        return this.plants.get(plantId) || null;
    }

    public getAllPlants(): PlantData[] {
        return Array.from(this.plants.values());
    }

    public getAvailableSeeds(): SeedConfig[] {
        return Object.values(SEED_CONFIGS);
    }
}
