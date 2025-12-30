/**
 * 设置面板
 */

import { _decorator, Component, Button, Slider, Label, Toggle } from 'cc';
import { AudioManager } from '../Utils/AudioManager';
import { SaveManager } from '../Managers/SaveManager';
import { GameManager } from '../Managers/GameManager';

const { ccclass, property } = _decorator;

@ccclass('SettingsPanel')
export class SettingsPanel extends Component {
    @property(Slider)
    bgmVolumeSlider: Slider | null = null;

    @property(Slider)
    sfxVolumeSlider: Slider | null = null;

    @property(Toggle)
    muteToggle: Toggle | null = null;

    @property(Button)
    saveButton: Button | null = null;

    @property(Button)
    closeButton: Button | null = null;

    @property(Label)
    bgmVolumeLabel: Label | null = null;

    @property(Label)
    sfxVolumeLabel: Label | null = null;

    private audioManager: AudioManager | null = null;
    private saveManager: SaveManager | null = null;

    onLoad(): void {
        this.audioManager = AudioManager.instance;
        this.saveManager = SaveManager.instance;

        if (this.bgmVolumeSlider) {
            this.bgmVolumeSlider.node.on('slide', this.onBGMVolumeChanged, this);
        }

        if (this.sfxVolumeSlider) {
            this.sfxVolumeSlider.node.on('slide', this.onSFXVolumeChanged, this);
        }

        if (this.muteToggle) {
            this.muteToggle.node.on('toggle', this.onMuteToggled, this);
        }

        if (this.saveButton) {
            this.saveButton.node.on('click', this.onSaveClicked, this);
        }

        if (this.closeButton) {
            this.closeButton.node.on('click', this.close, this);
        }

        this.node.active = false;
    }

    public open(): void {
        this.node.active = true;
        this.initSettings();
    }

    public close(): void {
        this.node.active = false;
    }

    private initSettings(): void {
        if (!this.audioManager) return;

        const bgmVolume = this.audioManager.getBGMVolume();
        const sfxVolume = this.audioManager.getSFXVolume();
        const isMuted = this.audioManager.isMutedState();

        if (this.bgmVolumeSlider) {
            this.bgmVolumeSlider.progress = bgmVolume;
        }

        if (this.sfxVolumeSlider) {
            this.sfxVolumeSlider.progress = sfxVolume;
        }

        if (this.muteToggle) {
            this.muteToggle.isChecked = isMuted;
        }

        this.updateVolumeLabels(bgmVolume, sfxVolume);
    }

    private onBGMVolumeChanged(slider: Slider): void {
        if (!this.audioManager) return;

        const volume = slider.progress;
        this.audioManager.setBGMVolume(volume);

        if (this.bgmVolumeLabel) {
            this.bgmVolumeLabel.string = `${Math.floor(volume * 100)}%`;
        }
    }

    private onSFXVolumeChanged(slider: Slider): void {
        if (!this.audioManager) return;

        const volume = slider.progress;
        this.audioManager.setSFXVolume(volume);

        if (this.sfxVolumeLabel) {
            this.sfxVolumeLabel.string = `${Math.floor(volume * 100)}%`;
        }
    }

    private onMuteToggled(toggle: Toggle): void {
        if (!this.audioManager) return;

        this.audioManager.setMuted(toggle.isChecked);
    }

    private onSaveClicked(): void {
        if (this.saveManager) {
            this.saveManager.saveGame();
            console.log('[SettingsPanel] 游戏已保�?);
        }
    }

    private updateVolumeLabels(bgmVolume: number, sfxVolume: number): void {
        if (this.bgmVolumeLabel) {
            this.bgmVolumeLabel.string = `${Math.floor(bgmVolume * 100)}%`;
        }

        if (this.sfxVolumeLabel) {
            this.sfxVolumeLabel.string = `${Math.floor(sfxVolume * 100)}%`;
        }
    }
}
