/**
 * 店铺主场�? * 游戏的主要场�?包含店铺经营界面
 */

import { _decorator, Component, Node, instantiate, Prefab } from 'cc';
import { GameManager } from '../Managers/GameManager';
import { WalletManager } from '../Managers/WalletManager';
import { InventoryManager } from '../Managers/InventoryManager';

const { ccclass, property } = _decorator;

@ccclass('ShopScene')
export class ShopScene extends Component {
    /** 游戏管理器节�?*/
    @property(Node)
    gameManagerNode: Node | null = null;

    /** 钱包管理器节�?*/
    @property(Node)
    walletManagerNode: Node | null = null;

    /** 库存管理器节�?*/
    @property(Node)
    inventoryManagerNode: Node | null = null;

    /** 顾客容器 */
    @property(Node)
    customerContainer: Node | null = null;

    /** 顾客预制�?*/
    @property(Prefab)
    customerPrefab: Prefab | null = null;

    /** 商顾客生成间�?(�? */
    private customerSpawnInterval: number = 5;

    /** 上次生成时间 */
    private lastSpawnTime: number = 0;

    onLoad(): void {
        console.log('[ShopScene] 场景加载');

        // 确保管理器存�?        this.ensureManagers();

        // 监听游戏事件
        this.setupEventListeners();
    }

    start(): void {
        console.log('[ShopScene] 场景开�?);

        // 初始化UI
        this.initUI();
    }

    update(deltaTime: number): void {
        // 顾客生成逻辑
        this.handleCustomerSpawn(deltaTime);
    }

    /**
     * 确保管理器存�?     */
    private ensureManagers(): void {
        let gameMgr = GameManager.instance;
        let walletMgr = WalletManager.instance;
        let invMgr = InventoryManager.instance;

        // 如果管理器不存在,尝试从场景节点获�?        if (!gameMgr && this.gameManagerNode) {
            gameMgr = this.gameManagerNode.getComponent(GameManager);
        }
        if (!walletMgr && this.walletManagerNode) {
            walletMgr = this.walletManagerNode.getComponent(WalletManager);
        }
        if (!invMgr && this.inventoryManagerNode) {
            invMgr = this.inventoryManagerNode.getComponent(InventoryManager);
        }

        if (!gameMgr || !walletMgr || !invMgr) {
            console.error('[ShopScene] 管理器未正确初始�?);
        }
    }

    /**
     * 设置事件监听
     */
    private setupEventListeners(): void {
        const gameMgr = GameManager.instance;
        if (gameMgr) {
            gameMgr.node.on('level-up', this.onLevelUp, this);
        }

        const walletMgr = WalletManager.instance;
        if (walletMgr) {
            walletMgr.node.on('currency-changed', this.onCurrencyChanged, this);
        }
    }

    /**
     * 初始化UI
     */
    private initUI(): void {
        console.log('[ShopScene] 初始化UI');
        // TODO: 初始化UI显示
    }

    /**
     * 处理顾客生成
     */
    private handleCustomerSpawn(deltaTime: number): void {
        this.lastSpawnTime += deltaTime;

        if (this.lastSpawnTime >= this.customerSpawnInterval) {
            this.lastSpawnTime = 0;
            this.spawnCustomer();
        }
    }

    /**
     * 生成顾客
     */
    private spawnCustomer(): void {
        if (!this.customerContainer || !this.customerPrefab) {
            console.warn('[ShopScene] 顾客容器或预制体未设�?);
            return;
        }

        const customer = instantiate(this.customerPrefab);
        this.customerContainer.addChild(customer);

        console.log('[ShopScene] 生成顾客');
    }

    /**
     * 升级事件回调
     */
    private onLevelUp(data: any): void {
        console.log(`[ShopScene] 升级�? ${data.levelName}`);
        // TODO: 显示升级动画/UI
    }

    /**
     * 货币变化事件回调
     */
    private onCurrencyChanged(data: any): void {
        // TODO: 更新UI显示
    }

    /**
     * 场景销�?     */
    onDestroy(): void {
        // 移除事件监听
        const gameMgr = GameManager.instance;
        if (gameMgr) {
            gameMgr.node.off('level-up', this.onLevelUp, this);
        }

        const walletMgr = WalletManager.instance;
        if (walletMgr) {
            walletMgr.node.off('currency-changed', this.onCurrencyChanged, this);
        }
    }
}
