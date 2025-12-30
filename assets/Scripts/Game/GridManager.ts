/**
 * 网格管理�? * 管理店铺的网格系�?处理物体放置和碰撞检�? */

import { _decorator, Component, Node, Vec2, Vec3, UITransform } from 'cc';
import { ShelfData } from '../Data/ShelfData';
import { ShelfType } from '../Data/GameEnums';
import { GRID_CONFIG } from '../Data/GameConstants';

const { ccclass, property } = _decorator;

/** 网格单元格状�?*/
export enum CellState {
    /** 空闲 */
    EMPTY = 0,
    /** 已占�?*/
    OCCUPIED = 1,
    /** 不可建造区�?*/
    BLOCKED = 2
}

/** 网格数据 */
interface GridData {
    /** 单元格状�?*/
    state: CellState;
    /** 占用的货架ID */
    shelfId: string;
    /** 占用的节�?*/
    occupyingNode: Node | null;
}

@ccclass('GridManager')
export class GridManager extends Component {
    /** 单例实例 */
    private static _instance: GridManager | null = null;

    /** 网格宽度 */
    @property
    gridWidth: number = GRID_CONFIG.SHOP_GRID_WIDTH;

    /** 网格高度 */
    @property
    gridHeight: number = GRID_CONFIG.SHOP_GRID_HEIGHT;

    /** 单元格大�?*/
    @property
    cellSize: number = GRID_CONFIG.CELL_SIZE;

    /** 网格数据 */
    private grid: GridData[][] = [];

    /** 货架列表 */
    private shelves: Map<string, ShelfData> = new Map();

    /** 单例获取 */
    public static get instance(): GridManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (GridManager._instance === null) {
            GridManager._instance = this;
        } else {
            this.node.destroy();
        }

        // 初始化网�?        this.initGrid();
    }

    /**
     * 初始化网�?     */
    private initGrid(): void {
        this.grid = [];

        for (let x = 0; x < this.gridWidth; x++) {
            this.grid[x] = [];
            for (let y = 0; y < this.gridHeight; y++) {
                this.grid[x][y] = {
                    state: CellState.EMPTY,
                    shelfId: '',
                    occupyingNode: null
                };
            }
        }

        console.log(`[GridManager] 网格初始化完�? ${this.gridWidth}x${this.gridHeight}`);
    }

    /**
     * 检查位置是否可以放�?     */
    public canPlaceAt(gridX: number, gridY: number, width: number, height: number): boolean {
        // 检查边�?        if (gridX < 0 || gridY < 0 || gridX + width > this.gridWidth || gridY + height > this.gridHeight) {
            return false;
        }

        // 检查每个单元格
        for (let x = gridX; x < gridX + width; x++) {
            for (let y = gridY; y < gridY + height; y++) {
                if (this.grid[x][y].state !== CellState.EMPTY) {
                    return false;
                }
            }
        }

        return true;
    }

    /**
     * 放置货架
     */
    public placeShelf(shelfData: ShelfData, node: Node): boolean {
        const { id, gridX, gridY, width, height } = shelfData;

        // 检查是否可以放�?        if (!this.canPlaceAt(gridX, gridY, width, height)) {
            console.warn(`[GridManager] 位置 (${gridX}, ${gridY}) 无法放置货架`);
            return false;
        }

        // 占用网格
        for (let x = gridX; x < gridX + width; x++) {
            for (let y = gridY; y < gridY + height; y++) {
                this.grid[x][y].state = CellState.OCCUPIED;
                this.grid[x][y].shelfId = id;
                this.grid[x][y].occupyingNode = node;
            }
        }

        // 添加到货架列�?        this.shelves.set(id, shelfData);

        console.log(`[GridManager] 放置货架: ${id} at (${gridX}, ${gridY})`);
        return true;
    }

    /**
     * 移除货架
     */
    public removeShelf(shelfId: string): boolean {
        const shelfData = this.shelves.get(shelfId);
        if (!shelfData) {
            console.warn(`[GridManager] 货架不存�? ${shelfId}`);
            return false;
        }

        const { gridX, gridY, width, height } = shelfData;

        // 释放网格
        for (let x = gridX; x < gridX + width; x++) {
            for (let y = gridY; y < gridY + height; y++) {
                this.grid[x][y].state = CellState.EMPTY;
                this.grid[x][y].shelfId = '';
                this.grid[x][y].occupyingNode = null;
            }
        }

        // 从货架列表移�?        this.shelves.delete(shelfId);

        console.log(`[GridManager] 移除货架: ${shelfId}`);
        return true;
    }

    /**
     * 获取指定位置的货�?     */
    public getShelfAt(gridX: number, gridY: number): ShelfData | null {
        if (gridX < 0 || gridX >= this.gridWidth || gridY < 0 || gridY >= this.gridHeight) {
            return null;
        }

        const shelfId = this.grid[gridX][gridY].shelfId;
        if (shelfId) {
            return this.shelves.get(shelfId) || null;
        }

        return null;
    }

    /**
     * 获取所有货�?     */
    public getAllShelves(): ShelfData[] {
        return Array.from(this.shelves.values());
    }

    /**
     * 获取货架数量
     */
    public getShelfCount(): number {
        return this.shelves.size;
    }

    /**
     * 世界坐标转网格坐�?     */
    public worldToGrid(worldPos: Vec3): Vec2 {
        const gridX = Math.floor(worldPos.x / this.cellSize);
        const gridY = Math.floor(worldPos.y / this.cellSize);
        return new Vec2(gridX, gridY);
    }

    /**
     * 网格坐标转世界坐�?     */
    public gridToWorld(gridX: number, gridY: number): Vec3 {
        const worldX = gridX * this.cellSize + this.cellSize / 2;
        const worldY = gridY * this.cellSize + this.cellSize / 2;
        return new Vec3(worldX, worldY, 0);
    }

    /**
     * 设置单元格状�?(用于标记不可建造区�?
     */
    public setCellState(gridX: number, gridY: number, state: CellState): void {
        if (gridX >= 0 && gridX < this.gridWidth && gridY >= 0 && gridY < this.gridHeight) {
            this.grid[gridX][gridY].state = state;
        }
    }

    /**
     * 获取单元格状�?     */
    public getCellState(gridX: number, gridY: number): CellState {
        if (gridX >= 0 && gridX < this.gridWidth && gridY >= 0 && gridY < this.gridHeight) {
            return this.grid[gridX][gridY].state;
        }
        return CellState.BLOCKED;
    }

    /**
     * 清空所有货�?     */
    public clearAllShelves(): void {
        this.shelves.clear();
        this.initGrid();
    }

    /**
     * 保存数据
     */
    public saveData(): object {
        const shelvesData: any[] = [];
        this.shelves.forEach((shelf) => {
            shelvesData.push({
                id: shelf.id,
                type: shelf.type,
                gridX: shelf.gridX,
                gridY: shelf.gridY,
                width: shelf.width,
                height: shelf.height,
                totalCapacity: shelf.totalCapacity,
                slots: shelf.slots
            });
        });

        return {
            gridWidth: this.gridWidth,
            gridHeight: this.gridHeight,
            shelves: shelvesData
        };
    }

    /**
     * 加载数据
     */
    public loadData(data: any): void {
        if (data.gridWidth) this.gridWidth = data.gridWidth;
        if (data.gridHeight) this.gridHeight = data.gridHeight;

        this.initGrid();

        if (data.shelves) {
            data.shelves.forEach((shelfData: any) => {
                const shelf = new ShelfData(
                    shelfData.id,
                    shelfData.type,
                    shelfData.gridX,
                    shelfData.gridY,
                    shelfData.totalCapacity
                );
                shelf.width = shelfData.width;
                shelf.height = shelfData.height;
                shelf.slots = shelfData.slots || [];
                this.shelves.set(shelf.id, shelf);
            });
        }
    }
}
