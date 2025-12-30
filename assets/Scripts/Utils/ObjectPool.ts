/**
 * 对象�? * 用于管理顾客、特效等频繁创建销毁的对象
 */

import { _decorator, Component, Node, Prefab, instantiate } from 'cc';

const { ccclass, property } = _decorator;

interface PoolInfo {
    prefab: Prefab;
    availableNodes: Node[];
    usedNodes: Set<Node>;
}

@ccclass('ObjectPool')
export class ObjectPool extends Component {
    private static _instance: ObjectPool | null = null;
    private pools: Map<string, PoolInfo> = new Map();

    public static get instance(): ObjectPool | null {
        return this._instance;
    }

    onLoad(): void {
        if (ObjectPool._instance === null) {
            ObjectPool._instance = this;
            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }

    public createPool(poolName: string, prefab: Prefab, initialSize: number = 5): void {
        if (this.pools.has(poolName)) {
            console.warn(`[ObjectPool] 对象�?${poolName} 已存在`);
            return;
        }

        const poolInfo: PoolInfo = {
            prefab: prefab,
            availableNodes: [],
            usedNodes: new Set()
        };

        // 预创建对�?        for (let i = 0; i < initialSize; i++) {
            const node = instantiate(prefab);
            node.active = false;
            this.node.addChild(node);
            poolInfo.availableNodes.push(node);
        }

        this.pools.set(poolName, poolInfo);
        console.log(`[ObjectPool] 创建对象�? ${poolName}, 大小: ${initialSize}`);
    }

    public getFromPool(poolName: string): Node | null {
        const poolInfo = this.pools.get(poolName);
        if (!poolInfo) {
            console.error(`[ObjectPool] 对象�?${poolName} 不存在`);
            return null;
        }

        let node: Node;

        if (poolInfo.availableNodes.length > 0) {
            node = poolInfo.availableNodes.pop()!;
        } else {
            node = instantiate(poolInfo.prefab);
            this.node.addChild(node);
        }

        node.active = true;
        poolInfo.usedNodes.add(node);

        return node;
    }

    public returnToPool(poolName: string, node: Node): void {
        const poolInfo = this.pools.get(poolName);
        if (!poolInfo) {
            console.error(`[ObjectPool] 对象�?${poolName} 不存在`);
            return;
        }

        if (poolInfo.usedNodes.has(node)) {
            poolInfo.usedNodes.delete(node);
            node.active = false;
            poolInfo.availableNodes.push(node);
        }
    }

    public clearPool(poolName: string): void {
        const poolInfo = this.pools.get(poolName);
        if (!poolInfo) return;

        poolInfo.availableNodes.forEach(node => node.destroy());
        poolInfo.usedNodes.forEach(node => node.destroy());

        this.pools.delete(poolName);
        console.log(`[ObjectPool] 清空对象�? ${poolName}`);
    }

    public getPoolUsage(poolName: string): { available: number; used: number } {
        const poolInfo = this.pools.get(poolName);
        if (!poolInfo) {
            return { available: 0, used: 0 };
        }

        return {
            available: poolInfo.availableNodes.length,
            used: poolInfo.usedNodes.size
        };
    }
}
