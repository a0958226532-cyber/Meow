/**
 * 场景管理�? * 负责场景切换和加�? */

import { _decorator, Component, director, Scene } from 'cc';
import { SCENE_NAMES } from '../Data/GameConstants';

const { ccclass } = _decorator;

@ccclass('SceneManager')
export class SceneManager extends Component {
    private static _instance: SceneManager | null = null;
    private currentScene: string = '';

    public static get instance(): SceneManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (SceneManager._instance === null) {
            SceneManager._instance = this;
            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }

    public loadShopScene(): void {
        this.loadScene(SCENE_NAMES.SHOP);
    }

    public loadBackyardScene(): void {
        this.loadScene(SCENE_NAMES.BACKYARD);
    }

    private loadScene(sceneName: string): void {
        director.loadScene(sceneName, (err: Error | null) => {
            if (err) {
                console.error(`[SceneManager] 场景加载失败: ${sceneName}`, err);
            } else {
                console.log(`[SceneManager] 场景加载成功: ${sceneName}`);
                this.currentScene = sceneName;
            }
        });
    }

    public getCurrentScene(): string {
        return this.currentScene;
    }
}
