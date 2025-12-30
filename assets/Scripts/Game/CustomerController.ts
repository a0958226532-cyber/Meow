/**
 * 顾客控制�? * 控制顾客的行为和AI
 */

import { _decorator, Component, Node, Vec3, Sprite } from 'cc';
import { CustomerData, CustomerPreference } from '../Data/CustomerData';
import { CustomerType, CustomerState, ItemType } from '../Data/GameEnums';
import { GridManager } from './GridManager';
import { PathFinder } from '../Utils/PathFinder';
import { ShelfData } from '../Data/ShelfData';
import { WalletManager } from '../Managers/WalletManager';
import { GameManager } from '../Managers/GameManager';
import { ITEM_CONFIGS } from '../Data/ItemConfig';

const { ccclass, property } = _decorator;

@ccclass('CustomerController')
export class CustomerController extends Component {
    private customerData: CustomerData | null = null;
    private currentState: CustomerState = CustomerState.ENTERING;
    private path: Vec2[] = [];
    private currentPathIndex: number = 0;
    private targetShelf: ShelfData | null = null;
    private moveSpeed: number = 150;
    private pathFinder: PathFinder | null = null;
    private waitTime: number = 0;

    onLoad(): void {
        this.moveSpeed = 150;
    }

    public initCustomer(type: CustomerType): void {
        this.customerData = new CustomerData(type);
        this.currentState = CustomerState.ENTERING;

        const gridMgr = GridManager.instance;
        if (gridMgr) {
            this.pathFinder = new PathFinder(gridMgr);
        }

        this.generateShoppingList();
    }

    private generateShoppingList(): void {
        if (!this.customerData) return;

        const gridMgr = GridManager.instance;
        if (!gridMgr) return;

        const shelves = gridMgr.getAllShelves();
        if (shelves.length === 0) return;

        const preferences = this.getCustomerPreferences();
        const validShelves = shelves.filter(shelf => {
            const items = shelf.getAllItems();
            return items.some(item => {
                const itemConfig = ITEM_CONFIGS[item.itemId];
                return itemConfig && preferences.preferredTypes.indexOf(itemConfig.type) >= 0;
            });
        });

        const numItems = Math.floor(Math.random() * (preferences.purchaseRange[1] - preferences.purchaseRange[0] + 1)) + preferences.purchaseRange[0];
        for (let i = 0; i < Math.min(numItems, validShelves.length); i++) {
            const randomShelf = validShelves[Math.floor(Math.random() * validShelves.length)];
            const items = randomShelf.getAllItems();
            if (items.length > 0) {
                this.customerData.addToShoppingList(items[0].itemId);
            }
        }
    }

    private getCustomerPreferences(): CustomerPreference {
        if (!this.customerData) return {
            preferredTypes: [ItemType.GENERAL],
            purchasingPower: 1,
            patienceMultiplier: 1,
            priceSensitive: false,
            purchaseRange: [1, 2]
        };

        const configs: Record<CustomerType, CustomerPreference> = {
            [CustomerType.STRAY_ORANGE]: {
                preferredTypes: [ItemType.GENERAL],
                purchasingPower: 0.5,
                patienceMultiplier: 1.0,
                priceSensitive: true,
                purchaseRange: [1, 2]
            },
            [CustomerType.HOUSEWIFE_CALICO]: {
                preferredTypes: [ItemType.FRESH],
                purchasingPower: 1.0,
                patienceMultiplier: 1.5,
                priceSensitive: true,
                purchaseRange: [2, 4]
            },
            [CustomerType.RICH_RAGDOLL]: {
                preferredTypes: [ItemType.FLOWER, ItemType.FISH, ItemType.COOKED],
                purchasingPower: 2.0,
                patienceMultiplier: 0.5,
                priceSensitive: false,
                purchaseRange: [3, 5]
            },
            [CustomerType.BLOGGER]: {
                preferredTypes: [ItemType.COOKED, ItemType.FLOWER],
                purchasingPower: 1.5,
                patienceMultiplier: 0.8,
                priceSensitive: false,
                purchaseRange: [1, 3]
            }
        };

        return configs[this.customerData.type];
    }

    update(deltaTime: number): void {
        if (!this.customerData) return;

        this.updatePatience(deltaTime);
        this.stateMachine(deltaTime);
    }

    private updatePatience(deltaTime: number): void {
        if (!this.customerData) return;

        if (this.currentState === CustomerState.QUEUING) {
            this.customerData.decreasePatience(2 * deltaTime);
        }

        if (this.customerData.isOutOfPatience()) {
            this.leaveShop(true);
        }
    }

    private stateMachine(deltaTime: number): void {
        switch (this.currentState) {
            case CustomerState.ENTERING:
                this.moveToRandomPosition();
                break;
            case CustomerState.SEARCHING:
                this.findNextItem();
                break;
            case CustomerState.MOVING_TO_SHELF:
                this.moveToTarget(deltaTime);
                break;
            case CustomerState.TAKING_ITEM:
                this.takeItem();
                break;
            case CustomerState.MOVING_TO_COUNTER:
                this.moveToCounter(deltaTime);
                break;
            case CustomerState.QUEUING:
                this.waitInQueue(deltaTime);
                break;
            case CustomerState.PAYING:
                this.payForItems();
                break;
            case CustomerState.LEAVING:
            case CustomerState.ANGRY_LEAVING:
                this.exitShop();
                break;
        }
    }

    private moveToRandomPosition(): void {
        this.currentState = CustomerState.SEARCHING;
    }

    private findNextItem(): void {
        if (!this.customerData || this.customerData.isShoppingComplete()) {
            this.currentState = CustomerState.MOVING_TO_COUNTER;
            return;
        }

        const gridMgr = GridManager.instance;
        if (!gridMgr) return;

        const shelves = gridMgr.getAllShelves();
        for (const shelf of shelves) {
            const items = shelf.getAllItems();
            for (const item of items) {
                if (this.customerData!.shoppingList.indexOf(item.itemId) >= 0) {
                    this.targetShelf = shelf;
                    this.calculatePath(shelf.gridX, shelf.gridY);
                    this.currentState = CustomerState.MOVING_TO_SHELF;
                    return;
                }
            }
        }

        this.leaveShop(false);
    }

    private calculatePath(targetX: number, targetY: number): void {
        if (!this.pathFinder || !this.node) return;

        const gridMgr = GridManager.instance;
        if (!gridMgr) return;

        const currentPos = this.node.getPosition();
        const startGrid = gridMgr.worldToGrid(currentPos);

        this.path = this.pathFinder.findPath(startGrid.x, startGrid.y, targetX, targetY);
        this.currentPathIndex = 0;
    }

    private moveToTarget(deltaTime: number): void {
        if (this.path.length === 0 || this.currentPathIndex >= this.path.length) {
            this.currentState = CustomerState.TAKING_ITEM;
            return;
        }

        if (!this.node) return;

        const gridMgr = GridManager.instance;
        if (!gridMgr) return;

        const targetGrid = this.path[this.currentPathIndex];
        const targetWorld = gridMgr.gridToWorld(targetGrid.x, targetGrid.y);

        const currentPos = this.node.getPosition();
        const direction = new Vec3();
        Vec3.subtract(direction, targetWorld, currentPos);
        const distance = direction.length();

        if (distance < 5) {
            this.currentPathIndex++;
        } else {
            Vec3.normalize(direction, direction);
            const movement = direction.clone().multiplyScalar(this.moveSpeed * deltaTime);
            this.node.setPosition(currentPos.add(movement));
        }
    }

    private takeItem(): void {
        if (!this.customerData || !this.targetShelf) return;

        const items = this.targetShelf.getAllItems();
        if (items.length > 0) {
            const item = items[0];
            this.customerData.purchasedItems.push(item.itemId);
            this.customerData.shoppingList = this.customerData.shoppingList.filter(id => id !== item.itemId);

            const shelfCtrl = this.targetShelf;
            // TODO: 从货架移除物�?        }

        if (this.customerData.isShoppingComplete()) {
            this.currentState = CustomerState.MOVING_TO_COUNTER;
        } else {
            this.currentState = CustomerState.SEARCHING;
        }
    }

    private moveToCounter(deltaTime: number): void {
        // 简�?直接移动到出口附�?        this.currentState = CustomerState.QUEUING;
        this.waitTime = 2;
    }

    private waitInQueue(deltaTime: number): void {
        this.waitTime -= deltaTime;
        if (this.waitTime <= 0) {
            this.currentState = CustomerState.PAYING;
        }
    }

    private payForItems(): void {
        if (!this.customerData) return;

        const wallet = WalletManager.instance;
        const gameMgr = GameManager.instance;

        if (!wallet || !gameMgr) return;

        let totalCost = 0;
        for (const itemId of this.customerData.purchasedItems) {
            const config = ITEM_CONFIGS[itemId];
            if (config) {
                totalCost += config.basePrice;
            }
        }

        wallet.addCurrency('fish_dried' as any, totalCost);
        gameMgr.addReputation(5);

        this.currentState = CustomerState.LEAVING;
    }

    private leaveShop(angry: boolean): void {
        if (angry) {
            this.currentState = CustomerState.ANGRY_LEAVING;

            const gameMgr = GameManager.instance;
            if (gameMgr) {
                gameMgr.decreaseReputation(10);
            }
        } else {
            this.currentState = CustomerState.LEAVING;
        }
    }

    private exitShop(): void {
        this.node.destroy();
    }
}
