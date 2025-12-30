/**
 * 顶部UI�? * 显示金币、声望、等级等信息
 */

import { _decorator, Component, Label, Button } from 'cc';
import { GameManager } from '../Managers/GameManager';
import { WalletManager } from '../Managers/WalletManager';

const { ccclass, property } = _decorator;

@ccclass('TopUIBar')
export class TopUIBar extends Component {
    /** 金币显示标签 */
    @property(Label)
    fishDriedLabel: Label | null = null;

    /** 声望显示标签 */
    @property(Label)
    reputationLabel: Label | null = null;

    /** 等级显示标签 */
    @property(Label)
    levelLabel: Label | null = null;

    /** 暂停按钮 */
    @property(Button)
    pauseButton: Button | null = null;

    /** 设置按钮 */
    @property(Button)
    settingsButton: Button | null = null;

    /** 倍速按�?*/
    @property(Button)
    speedButton: Button | null = null;

    /** 当前游戏速度 */
    private currentSpeed: number = 1;

    onLoad(): void {
        console.log('[TopUIBar] UI加载');

        // 设置按钮事件
        this.setupButtonEvents();

        // 监听管理器事�?        this.setupEventListeners();

        // 更新初始显示
        this.updateDisplay();
    }

    start(): void {
        this.updateDisplay();
    }

    /**
     * 设置按钮事件
     */
    private setupButtonEvents(): void {
        if (this.pauseButton) {
            this.pauseButton.node.on('click', this.onPauseClicked, this);
        }

        if (this.settingsButton) {
            this.settingsButton.node.on('click', this.onSettingsClicked, this);
        }

        if (this.speedButton) {
            this.speedButton.node.on('click', this.onSpeedClicked, this);
        }
    }

    /**
     * 设置事件监听
     */
    private setupEventListeners(): void {
        const walletMgr = WalletManager.instance;
        if (walletMgr) {
            walletMgr.node.on('currency-changed', this.updateDisplay, this);
        }

        const gameMgr = GameManager.instance;
        if (gameMgr) {
            gameMgr.node.on('reputation-changed', this.updateDisplay, this);
            gameMgr.node.on('level-up', this.updateDisplay, this);
        }
    }

    /**
     * 更新显示
     */
    private updateDisplay(): void {
        const walletMgr = WalletManager.instance;
        const gameMgr = GameManager.instance;

        if (walletMgr && this.fishDriedLabel) {
            this.fishDriedLabel.string = `小鱼�? ${walletMgr.getFishDried()}`;
        }

        if (gameMgr && this.reputationLabel) {
            this.reputationLabel.string = `声望: ${gameMgr.getReputation()}`;
        }

        if (gameMgr && this.levelLabel) {
            const levelConfig = gameMgr.getLevelConfig();
            this.levelLabel.string = `等级: ${levelConfig.name}`;
        }

        // 更新倍速按钮显�?        if (this.speedButton) {
            const label = this.speedButton.getComponentInChildren(Label);
            if (label) {
                label.string = `x${this.currentSpeed}`;
            }
        }
    }

    /**
     * 暂停按钮点击
     */
    private onPauseClicked(): void {
        const gameMgr = GameManager.instance;
        if (gameMgr) {
            gameMgr.togglePause();
            const isPaused = gameMgr.isPaused();

            if (this.pauseButton) {
                const label = this.pauseButton.getComponentInChildren(Label);
                if (label) {
                    label.string = isPaused ? '继续' : '暂停';
                }
            }
        }
    }

    /**
     * 设置按钮点击
     */
    private onSettingsClicked(): void {
        console.log('[TopUIBar] 打开设置面板');
        // TODO: 打开设置面板
    }

    /**
     * 倍速按钮点�?     */
    private onSpeedClicked(): void {
        const gameMgr = GameManager.instance;
        if (!gameMgr) return;

        // 切换速度: 1 -> 2 -> 3 -> 1
        this.currentSpeed = this.currentSpeed >= 3 ? 1 : this.currentSpeed + 1;
        gameMgr.setGameSpeed(this.currentSpeed);

        // 更新按钮显示
        const label = this.speedButton?.getComponentInChildren(Label);
        if (label) {
            label.string = `x${this.currentSpeed}`;
        }

        console.log(`[TopUIBar] 游戏速度: x${this.currentSpeed}`);
    }

    /**
     * 刷新UI (供外部调�?
     */
    public refresh(): void {
        this.updateDisplay();
    }

    onDestroy(): void {
        // 移除事件监听
        const walletMgr = WalletManager.instance;
        if (walletMgr) {
            walletMgr.node.off('currency-changed', this.updateDisplay, this);
        }

        const gameMgr = GameManager.instance;
        if (gameMgr) {
            gameMgr.node.off('reputation-changed', this.updateDisplay, this);
            gameMgr.node.off('level-up', this.updateDisplay, this);
        }
    }
}
