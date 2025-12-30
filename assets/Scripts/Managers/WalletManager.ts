/**
 * 钱包管理�? * 管理玩家的货币系�? */

import { _decorator, Component } from 'cc';
import { CurrencyType, ECONOMY_CONFIG, GAME_EVENTS } from '../Data/GameConstants';

const { ccclass, property } = _decorator;

@ccclass('WalletManager')
export class WalletManager extends Component {
    /** 单例实例 */
    private static _instance: WalletManager | null = null;

    /** 小鱼干数�?*/
    private _fishDried: number = ECONOMY_CONFIG.INITIAL_FISH_DRIED;

    /** 猫薄荷勋章数�?*/
    private _catnipMedals: number = 0;

    /** 单例获取 */
    public static get instance(): WalletManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (WalletManager._instance === null) {
            WalletManager._instance = this;
            // 防止场景切换时销�?            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }
    /* 获取小鱼干数�?     */
    /**
     * 获取小鱼干数�?     */
    public getFishDried(): number {
        return this._fishDried;
    }

    /**
     * 获取猫薄荷勋章数�?     */
    public getCatnipMedals(): number {
        return this._catnipMedals;
    }

    /**
     * 增加货币
     */
    public addCurrency(type: CurrencyType, amount: number): boolean {
        if (amount < 0) {
            console.warn('[WalletManager] 不能添加负数货币');
            return false;
        }

        switch (type) {
            case CurrencyType.FISH_DRIED:
                this._fishDried += amount;
                this.emitCurrencyEvent(CurrencyType.FISH_DRIED);
                break;
            case CurrencyType.CATNIP_MEDAL:
                this._catnipMedals += amount;
                this.emitCurrencyEvent(CurrencyType.CATNIP_MEDAL);
                break;
        }

        return true;
    }

    /**
     * 消费货币
     */
    public spendCurrency(type: CurrencyType, amount: number): boolean {
        if (amount < 0) {
            console.warn('[WalletManager] 不能消费负数货币');
            return false;
        }

        switch (type) {
            case CurrencyType.FISH_DRIED:
                if (this._fishDried < amount) {
                    console.warn('[WalletManager] 小鱼干不�?);
                    return false;
                }
                this._fishDried -= amount;
                this.emitCurrencyEvent(CurrencyType.FISH_DRIED);
                break;
            case CurrencyType.CATNIP_MEDAL:
                if (this._catnipMedals < amount) {
                    console.warn('[WalletManager] 猫薄荷勋章不�?);
                    return false;
                }
                this._catnipMedals -= amount;
                this.emitCurrencyEvent(CurrencyType.CATNIP_MEDAL);
                break;
        }

        return true;
    }

    /**
     * 检查是否有足够的货�?     */
    public hasEnoughCurrency(type: CurrencyType, amount: number): boolean {
        switch (type) {
            case CurrencyType.FISH_DRIED:
                return this._fishDried >= amount;
            case CurrencyType.CATNIP_MEDAL:
                return this._catnipMedals >= amount;
        }
        return false;
    }

    /**
     * 发送货币变化事�?     */
    private emitCurrencyEvent(type: CurrencyType): void {
        this.node.emit(GAME_EVENTS.CURRENCY_CHANGED, {
            type: type,
            fishDried: this._fishDried,
            catnipMedals: this._catnipMedals
        });
    }

    /**
     * 保存数据
     */
    public saveData(): object {
        return {
            fishDried: this._fishDried,
            catnipMedals: this._catnipMedals
        };
    }

    /**
     * 加载数据
     */
    public loadData(data: any): void {
        if (data.fishDried !== undefined) {
            this._fishDried = data.fishDried;
        }
        if (data.catnipMedals !== undefined) {
            this._catnipMedals = data.catnipMedals;
        }
    }

    /**
     * 重置数据
     */
    public reset(): void {
        this._fishDried = ECONOMY_CONFIG.INITIAL_FISH_DRIED;
        this._catnipMedals = 0;
        this.emitCurrencyEvent(CurrencyType.FISH_DRIED);
        this.emitCurrencyEvent(CurrencyType.CATNIP_MEDAL);
    }
}
