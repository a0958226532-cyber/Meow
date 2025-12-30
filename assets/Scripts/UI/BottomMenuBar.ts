/**
 * 底部功能菜单
 * 提供建造、进货、图鉴等功能入口
 */

import { _decorator, Component, Button } from 'cc';
import { GAME_EVENTS } from '../Data/GameConstants';

const { ccclass, property } = _decorator;

@ccclass('BottomMenuBar')
export class BottomMenuBar extends Component {
    /** 建造按�?*/
    @property(Button)
    buildButton: Button | null = null;

    /** 进货按钮 */
    @property(Button)
    purchaseButton: Button | null = null;

    /** 图鉴按钮 */
    @property(Button)
    handbookButton: Button | null = null;

    /** 员工按钮 */
    @property(Button)
    staffButton: Button | null = null;

    /** 切换到后院按�?*/
    @property(Button)
    backyardButton: Button | null = null;

    onLoad(): void {
        console.log('[BottomMenuBar] 底部菜单加载');

        // 设置按钮事件
        this.setupButtonEvents();
    }

    /**
     * 设置按钮事件
     */
    private setupButtonEvents(): void {
        if (this.buildButton) {
            this.buildButton.node.on('click', this.onBuildClicked, this);
        }

        if (this.purchaseButton) {
            this.purchaseButton.node.on('click', this.onPurchaseClicked, this);
        }

        if (this.handbookButton) {
            this.handbookButton.node.on('click', this.onHandbookClicked, this);
        }

        if (this.staffButton) {
            this.staffButton.node.on('click', this.onStaffClicked, this);
        }

        if (this.backyardButton) {
            this.backyardButton.node.on('click', this.onBackyardClicked, this);
        }
    }

    /**
     * 建造按钮点�?     */
    private onBuildClicked(): void {
        console.log('[BottomMenuBar] 打开建造面�?);
        this.node.emit('open-build-panel');
    }

    /**
     * 进货按钮点击
     */
    private onPurchaseClicked(): void {
        console.log('[BottomMenuBar] 打开进货面板');
        this.node.emit('open-purchase-panel');
    }

    /**
     * 图鉴按钮点击
     */
    private onHandbookClicked(): void {
        console.log('[BottomMenuBar] 打开图鉴');
        this.node.emit('open-handbook');
    }

    /**
     * 员工按钮点击
     */
    private onStaffClicked(): void {
        console.log('[BottomMenuBar] 打开员工面板');
        this.node.emit('open-staff-panel');
    }

    /**
     * 切换到后院按钮点�?     */
    private onBackyardClicked(): void {
        console.log('[BottomMenuBar] 切换到后�?);
        this.node.emit('switch-to-backyard');
    }

    /**
     * 禁用/启用按钮
     */
    public setButtonEnabled(buttonName: string, enabled: boolean): void {
        let button: Button | null = null;

        switch (buttonName) {
            case 'build':
                button = this.buildButton;
                break;
            case 'purchase':
                button = this.purchaseButton;
                break;
            case 'handbook':
                button = this.handbookButton;
                break;
            case 'staff':
                button = this.staffButton;
                break;
            case 'backyard':
                button = this.backyardButton;
                break;
        }

        if (button) {
            button.interactable = enabled;
        }
    }

    /**
     * 禁用所有按�?     */
    public disableAllButtons(): void {
        if (this.buildButton) this.buildButton.interactable = false;
        if (this.purchaseButton) this.purchaseButton.interactable = false;
        if (this.handbookButton) this.handbookButton.interactable = false;
        if (this.staffButton) this.staffButton.interactable = false;
        if (this.backyardButton) this.backyardButton.interactable = false;
    }

    /**
     * 启用所有按�?     */
    public enableAllButtons(): void {
        if (this.buildButton) this.buildButton.interactable = true;
        if (this.purchaseButton) this.purchaseButton.interactable = true;
        if (this.handbookButton) this.handbookButton.interactable = true;
        if (this.staffButton) this.staffButton.interactable = true;
        if (this.backyardButton) this.backyardButton.interactable = true;
    }
}
