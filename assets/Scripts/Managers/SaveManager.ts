/**
 * 存档管理�? * 负责游戏数据的保存和加载
 */

import { _decorator, Component } from 'cc';
import { GameManager } from './GameManager';
import { WalletManager } from './WalletManager';
import { InventoryManager } from './InventoryManager';
import { GridManager } from '../Game/GridManager';

const { ccclass } = _decorator;

interface SaveData {
    version: string;
    timestamp: number;
    gameData: any;
    walletData: any;
    inventoryData: any;
    gridData: any;
}

@ccclass('SaveManager')
export class SaveManager extends Component {
    private static _instance: SaveManager | null = null;
    private readonly SAVE_KEY = 'MeowShopSaveData';

    public static get instance(): SaveManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (SaveManager._instance === null) {
            SaveManager._instance = this;
            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }

    public saveGame(): boolean {
        try {
            const gameMgr = GameManager.instance;
            const walletMgr = WalletManager.instance;
            const invMgr = InventoryManager.instance;
            const gridMgr = GridManager.instance;

            if (!gameMgr || !walletMgr || !invMgr || !gridMgr) {
                console.error('[SaveManager] 管理器未初始�?无法保存');
                return false;
            }

            const saveData: SaveData = {
                version: '1.0.0',
                timestamp: Date.now(),
                gameData: gameMgr.saveData(),
                walletData: walletMgr.saveData(),
                inventoryData: invMgr.saveData(),
                gridData: gridMgr.saveData()
            };

            const jsonStr = JSON.stringify(saveData);
            localStorage.setItem(this.SAVE_KEY, jsonStr);

            console.log('[SaveManager] 游戏保存成功');
            return true;
        } catch (error) {
            console.error('[SaveManager] 保存失败:', error);
            return false;
        }
    }

    public loadGame(): boolean {
        try {
            const jsonStr = localStorage.getItem(this.SAVE_KEY);
            if (!jsonStr) {
                console.log('[SaveManager] 没有找到存档');
                return false;
            }

            const saveData: SaveData = JSON.parse(jsonStr);

            const gameMgr = GameManager.instance;
            const walletMgr = WalletManager.instance;
            const invMgr = InventoryManager.instance;
            const gridMgr = GridManager.instance;

            if (!gameMgr || !walletMgr || !invMgr || !gridMgr) {
                console.error('[SaveManager] 管理器未初始�?无法加载');
                return false;
            }

            gameMgr.loadData(saveData.gameData);
            walletMgr.loadData(saveData.walletData);
            invMgr.loadData(saveData.inventoryData);
            gridMgr.loadData(saveData.gridData);

            console.log('[SaveManager] 游戏加载成功');
            return true;
        } catch (error) {
            console.error('[SaveManager] 加载失败:', error);
            return false;
        }
    }

    public hasSaveData(): boolean {
        return localStorage.getItem(this.SAVE_KEY) !== null;
    }

    public deleteSave(): boolean {
        try {
            localStorage.removeItem(this.SAVE_KEY);
            console.log('[SaveManager] 存档删除成功');
            return true;
        } catch (error) {
            console.error('[SaveManager] 删除存档失败:', error);
            return false;
        }
    }

    public autoSave(): void {
        this.saveGame();
    }
}
