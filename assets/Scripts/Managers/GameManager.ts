/**
 * 游戏管理�? * 控制游戏的整体状态、等级、声望等
 */

import { _decorator, Component, Node } from 'cc';
import { ShopLevel, CustomerType } from '../Data/GameEnums';
import { SHOP_LEVEL_CONFIG, ECONOMY_CONFIG, GAME_EVENTS } from '../Data/GameConstants';
import { WalletManager } from './WalletManager';

const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    /** 单例实例 */
    private static _instance: GameManager | null = null;

    /** 当前店铺等级 */
    private _shopLevel: ShopLevel = ShopLevel.STREET_STALL;

    /** 当前声望 */
    private _reputation: number = ECONOMY_CONFIG.INITIAL_REPUTATION;

    /** 当前季节 */
    private _currentSeason: string = 'spring';

    /** 游戏是否暂停 */
    private _isPaused: boolean = false;

    /** 游戏速度倍率 */
    private _gameSpeed: number = 1;

    /** 游戏时间 (�? */
    private _gameTime: number = 0;

    /** 单例获取 */
    public static get instance(): GameManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (GameManager._instance === null) {
            GameManager._instance = this;
            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }

    start(): void {
        // 初始化游�?        this.initGame();
    }

    update(deltaTime: number): void {
        if (this._isPaused) return;

        // 更新游戏时间
        this._gameTime += deltaTime * this._gameSpeed;
    }

    /**
     * 初始化游�?     */
    private initGame(): void {
        this._shopLevel = ShopLevel.STREET_STALL;
        this._reputation = ECONOMY_CONFIG.INITIAL_REPUTATION;
        this._currentSeason = 'spring';
        this._gameTime = 0;
        this._gameSpeed = 1;
        this._isPaused = false;
    }

    /**
     * 获取当前店铺等级
     */
    public getShopLevel(): ShopLevel {
        return this._shopLevel;
    }

    /**
     * 获取等级配置
     */
    public getLevelConfig(): any {
        return SHOP_LEVEL_CONFIG[this._shopLevel];
    }

    /**
     * 尝试升级店铺
     */
    public tryUpgradeShop(): boolean {
        const currentLevel = this._shopLevel;
        const nextLevel = currentLevel + 1;

        // 检查是否已经是最高等�?        if (nextLevel > ShopLevel.SUPERMARKET) {
            console.warn('[GameManager] 已经是最高等�?);
            return false;
        }

        const config = SHOP_LEVEL_CONFIG[nextLevel];
        const wallet = WalletManager.instance;

        if (!wallet) {
            console.error('[GameManager] WalletManager 不存�?);
            return false;
        }

        // 检查升级条�?        if (!wallet.hasEnoughCurrency('fish_dried' as any, config.upgradeCost)) {
            console.warn('[GameManager] 小鱼干不�?);
            return false;
        }

        if (this._reputation < config.upgradeReputation) {
            console.warn('[GameManager] 声望不足');
            return false;
        }

        // 扣除费用并升�?        wallet.spendCurrency('fish_dried' as any, config.upgradeCost);
        this._shopLevel = nextLevel;

        // 发送升级事�?        this.node.emit(GAME_EVENTS.LEVEL_UP, {
            newLevel: this._shopLevel,
            levelName: config.name
        });

        console.log(`[GameManager] 升级成功! 当前等级: ${config.name}`);
        return true;
    }

    /**
     * 获取当前声望
     */
    public getReputation(): number {
        return this._reputation;
    }

    /**
     * 增加声望
     */
    public addReputation(amount: number): void {
        if (amount < 0) {
            console.warn('[GameManager] 不能添加负数声望');
            return;
        }

        const oldReputation = this._reputation;
        this._reputation += amount;

        // 发送声望变化事�?        this.node.emit(GAME_EVENTS.REPUTATION_CHANGED, {
            oldReputation: oldReputation,
            newReputation: this._reputation
        });
    }

    /**
     * 扣除声望
     */
    public decreaseReputation(amount: number): void {
        if (amount < 0) {
            console.warn('[GameManager] 不能扣除负数声望');
            return;
        }

        const oldReputation = this._reputation;
        this._reputation = Math.max(0, this._reputation - amount);

        // 发送声望变化事�?        this.node.emit(GAME_EVENTS.REPUTATION_CHANGED, {
            oldReputation: oldReputation,
            newReputation: this._reputation
        });
    }

    /**
     * 获取当前季节
     */
    public getCurrentSeason(): string {
        return this._currentSeason;
    }

    /**
     * 设置季节
     */
    public setSeason(season: string): void {
        this._currentSeason = season;
    }

    /**
     * 暂停游戏
     */
    public pauseGame(): void {
        this._isPaused = true;
    }

    /**
     * 恢复游戏
     */
    public resumeGame(): void {
        this._isPaused = false;
    }

    /**
     * 切换暂停状�?     */
    public togglePause(): void {
        this._isPaused = !this._isPaused;
    }

    /**
     * 获取游戏是否暂停
     */
    public isPaused(): boolean {
        return this._isPaused;
    }

    /**
     * 设置游戏速度
     */
    public setGameSpeed(speed: number): void {
        this._gameSpeed = Math.max(1, Math.min(3, speed));
    }

    /**
     * 获取游戏速度
     */
    public getGameSpeed(): number {
        return this._gameSpeed;
    }

    /**
     * 获取游戏时间
     */
    public getGameTime(): number {
        return this._gameTime;
    }

    /**
     * 保存数据
     */
    public saveData(): object {
        return {
            shopLevel: this._shopLevel,
            reputation: this._reputation,
            currentSeason: this._currentSeason,
            gameTime: this._gameTime
        };
    }

    /**
     * 加载数据
     */
    public loadData(data: any): void {
        if (data.shopLevel !== undefined) {
            this._shopLevel = data.shopLevel;
        }
        if (data.reputation !== undefined) {
            this._reputation = data.reputation;
        }
        if (data.currentSeason !== undefined) {
            this._currentSeason = data.currentSeason;
        }
        if (data.gameTime !== undefined) {
            this._gameTime = data.gameTime;
        }
    }

    /**
     * 重置游戏
     */
    public resetGame(): void {
        this.initGame();
    }
}
