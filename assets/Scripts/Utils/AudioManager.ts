/**
 * 音频管理�? * 管理背景音乐和音�? */

import { _decorator, Component, AudioClip, AudioSource, resources } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('AudioManager')
export class AudioManager extends Component {
    private static _instance: AudioManager | null = null;

    @property(AudioSource)
    bgmSource: AudioSource | null = null;

    @property(AudioSource)
    sfxSource: AudioSource | null = null;

    private bgmVolume: number = 0.5;
    private sfxVolume: number = 0.7;
    private isMuted: boolean = false;

    public static get instance(): AudioManager | null {
        return this._instance;
    }

    onLoad(): void {
        if (AudioManager._instance === null) {
            AudioManager._instance = this;
            game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
        }
    }

    public playBGM(audioClip: AudioClip, loop: boolean = true): void {
        if (!this.bgmSource || this.isMuted) return;

        this.bgmSource.clip = audioClip;
        this.bgmSource.loop = loop;
        this.bgmSource.volume = this.bgmVolume;
        this.bgmSource.play();
    }

    public stopBGM(): void {
        if (!this.bgmSource) return;
        this.bgmSource.stop();
    }

    public pauseBGM(): void {
        if (!this.bgmSource) return;
        this.bgmSource.pause();
    }

    public resumeBGM(): void {
        if (!this.bgmSource) return;
        this.bgmSource.play();
    }

    public playSFX(audioClip: AudioClip): void {
        if (!this.sfxSource || this.isMuted) return;

        this.sfxSource.playOneShot(audioClip, this.sfxVolume);
    }

    public setBGMVolume(volume: number): void {
        this.bgmVolume = Math.max(0, Math.min(1, volume));
        if (this.bgmSource) {
            this.bgmSource.volume = this.bgmVolume;
        }
    }

    public setSFXVolume(volume: number): void {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    }

    public setMuted(muted: boolean): void {
        this.isMuted = muted;

        if (muted) {
            this.stopBGM();
        }
    }

    public toggleMute(): void {
        this.setMuted(!this.isMuted);
    }

    public getBGMVolume(): number {
        return this.bgmVolume;
    }

    public getSFXVolume(): number {
        return this.sfxVolume;
    }

    public isMutedState(): boolean {
        return this.isMuted;
    }
}
