/**
 * Build System
 * Handles placing shelves in the shop
 */

import { _decorator, Component, Node, Prefab, instantiate, Vec3, Sprite, Color, Camera } from 'cc';
import { ShelfType } from '../Data/GameEnums';
import { ShelfData } from '../Data/ShelfData';
import { GridManager } from './GridManager';
import { WalletManager } from '../Managers/WalletManager';

const { ccclass, property } = _decorator;

interface ShelfPrefabConfig {
    type: ShelfType;
    prefab: Prefab | null;
    width: number;
    height: number;
    cost: number;
    capacity: number;
}

@ccclass('BuildSystem')
export class BuildSystem extends Component {
    private static _instance: BuildSystem | null = null;

    @property(Prefab)
    normalShelfPrefab: Prefab | null = null;

    @property(Prefab)
    fridgePrefab: Prefab | null = null;

    @property(Prefab)
    warmerPrefab: Prefab | null = null;

    @property(Prefab)
    displayPrefab: Prefab | null = null;

    @property(Node)
    shelfContainer: Node | null = null;

    private previewNode: Node | null = null;
    private currentShelfType: ShelfType = ShelfType.NORMAL;
    private isBuildMode: boolean = false;

    @property(Camera)
    mainCamera: Camera | null = null;

    public static get instance(): BuildSystem | null {
        return this._instance;
    }

    onLoad(): void {
        if (BuildSystem._instance === null) {
            BuildSystem._instance = this;
        } else {
            this.node.destroy();
        }
    }

    public startBuildMode(shelfType: ShelfType): void {
        this.currentShelfType = shelfType;
        this.isBuildMode = true;
        this.createPreviewNode();
        console.log(`[BuildSystem] Start build mode: ${shelfType}`);
    }

    public endBuildMode(): void {
        this.isBuildMode = false;
        if (this.previewNode) {
            this.previewNode.destroy();
            this.previewNode = null;
        }
        console.log('[BuildSystem] End build mode');
    }

    private createPreviewNode(): void {
        const config = this.getShelfConfig(this.currentShelfType);
        if (!config || !config.prefab) {
            console.error('[BuildSystem] Shelf prefab not found');
            return;
        }

        this.previewNode = instantiate(config.prefab);
        this.previewNode.setScale(1, 1, 1);

        const sprite = this.previewNode.getComponent(Sprite);
        if (sprite) {
            sprite.color = new Color(255, 255, 255, 128);
        }

        this.node.addChild(this.previewNode);
    }

    private tryPlaceShelf(worldPos: Vec3): boolean {
        const gridMgr = GridManager.instance;
        const wallet = WalletManager.instance;

        if (!gridMgr || !wallet) return false;

        const config = this.getShelfConfig(this.currentShelfType);
        if (!config) return false;

        if (!wallet.hasEnoughCurrency('fish_dried' as any, config.cost)) {
            console.warn('[BuildSystem] Not enough fish dried');
            return false;
        }

        const gridPos = gridMgr.worldToGrid(worldPos);

        if (!gridMgr.canPlaceAt(gridPos.x, gridPos.y, config.width, config.height)) {
            console.warn('[BuildSystem] Cannot place at this position');
            return false;
        }

        wallet.spendCurrency('fish_dried' as any, config.cost);

        const shelfNode = instantiate(config.prefab);
        const alignedPos = gridMgr.gridToWorld(gridPos.x, gridPos.y);
        shelfNode.setPosition(alignedPos);

        if (this.shelfContainer) {
            this.shelfContainer.addChild(shelfNode);
        }

        const shelfId = `shelf_${Date.now()}`;
        const shelfData = new ShelfData(shelfId, config.type, gridPos.x, gridPos.y, config.capacity);
        shelfData.width = config.width;
        shelfData.height = config.height;

        gridMgr.placeShelf(shelfData, shelfNode);

        console.log(`[BuildSystem] Shelf placed: ${shelfId}`);
        this.endBuildMode();
        return true;
    }

    private getShelfConfig(type: ShelfType): ShelfPrefabConfig | null {
        const configs: Record<ShelfType, ShelfPrefabConfig> = {
            [ShelfType.NORMAL]: {
                type: ShelfType.NORMAL,
                prefab: this.normalShelfPrefab,
                width: 1,
                height: 1,
                cost: 100,
                capacity: 20
            },
            [ShelfType.FRIDGE]: {
                type: ShelfType.FRIDGE,
                prefab: this.fridgePrefab,
                width: 1,
                height: 1,
                cost: 200,
                capacity: 15
            },
            [ShelfType.WARMER]: {
                type: ShelfType.WARMER,
                prefab: this.warmerPrefab,
                width: 1,
                height: 1,
                cost: 250,
                capacity: 15
            },
            [ShelfType.DISPLAY]: {
                type: ShelfType.DISPLAY,
                prefab: this.displayPrefab,
                width: 1,
                height: 1,
                cost: 300,
                capacity: 10
            }
        };

        return configs[type] || null;
    }
}
