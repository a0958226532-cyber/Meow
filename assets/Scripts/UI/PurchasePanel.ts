/**
 * 进货面板UI
 */

import { _decorator, Component, Node, Prefab, instantiate, ScrollView, Button, Label } from 'cc';
import { PurchaseSystem } from '../Game/PurchaseSystem';

const { ccclass, property } = _decorator;

@ccclass('PurchasePanel')
export class PurchasePanel extends Component {
    @property(ScrollView)
    scrollView: ScrollView | null = null;

    @property(Prefab)
    itemPrefab: Prefab | null = null;

    @property(Button)
    closeButton: Button | null = null;

    @property(Node)
    container: Node | null = null;

    private purchaseSystem: PurchaseSystem | null = null;

    onLoad(): void {
        if (this.closeButton) {
            this.closeButton.node.on('click', this.close, this);
        }

        this.node.active = false;
    }

    public open(): void {
        this.node.active = true;
        this.refreshList();
    }

    public close(): void {
        this.node.active = false;
    }

    private refreshList(): void {
        if (!this.container) return;

        this.container.removeAllChildren();

        const purchaseSystem = this.getComponent(PurchaseSystem);
        if (!purchaseSystem) return;

        const items = purchaseSystem.getAvailableItems();

        items.forEach(item => {
            const itemNode = instantiate(this.itemPrefab!);
            // TODO: 设置物品信息
            this.container!.addChild(itemNode);
        });
    }
}
