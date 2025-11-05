import * as Speech from 'expo-speech';
import Voice from '@react-native-voice/voice';
import { VoiceSettings } from '../types';

export class VoiceService {
  private isListening: boolean = false;
  private isSpeaking: boolean = false;
  private onSpeechResults?: (text: string) => void;
  private onSpeechError?: (error: string) => void;

  constructor() {
    this.initializeVoice();
  }

  private initializeVoice(): void {
    // Set up voice recognition callbacks
    Voice.onSpeechStart = this.onSpeechStart.bind(this);
    Voice.onSpeechEnd = this.onSpeechEnd.bind(this);
    Voice.onSpeechResults = this.onSpeechResults.bind(this);
    Voice.onSpeechError = this.onSpeechError.bind(this);
  }

  // Voice recognition methods
  async startListening(
    onResults: (text: string) => void,
    onError?: (error: string) => void
  ): Promise<void> {
    try {
      this.onSpeechResults = onResults;
      this.onSpeechError = onError;

      const isAvailable = await Voice.isAvailable();
      if (!isAvailable) {
        throw new Error('Speech recognition not available on this device');
      }

      await Voice.start('en-US');
      this.isListening = true;
    } catch (error) {
      console.error('Voice recognition error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Voice recognition failed';
      if (this.onSpeechError) {
        this.onSpeechError(errorMessage);
      }
    }
  }

  async stopListening(): Promise<void> {
    try {
      if (this.isListening) {
        await Voice.stop();
        await Voice.destroy();
        this.isListening = false;
      }
    } catch (error) {
      console.error('Error stopping voice recognition:', error);
    }
  }

  async destroyVoiceRecognition(): Promise<void> {
    try {
      await Voice.destroy();
      this.isListening = false;
    } catch (error) {
      console.error('Error destroying voice recognition:', error);
    }
  }

  private onSpeechStart(): void {
    console.log('Speech recognition started');
    this.isListening = true;
  }

  private onSpeechEnd(): void {
    console.log('Speech recognition ended');
    this.isListening = false;
  }

  private onSpeechResults(event: any): void {
    if (event.value && event.value[0]) {
      const text = event.value[0];
      console.log('Speech results:', text);
      if (this.onSpeechResults) {
        this.onSpeechResults(text);
      }
    }
  }

  private onSpeechError(event: any): void {
    console.error('Speech recognition error:', event);
    this.isListening = false;
    const errorMessage = event.error || 'Speech recognition failed';
    if (this.onSpeechError) {
      this.onSpeechError(errorMessage);
    }
  }

  // Text-to-speech methods
  async speak(
    text: string,
    settings: Partial<VoiceSettings> = {},
    onStart?: () => void,
    onDone?: () => void
  ): Promise<void> {
    try {
      if (this.isSpeaking) {
        await this.stopSpeaking();
      }

      const options: Speech.SpeechOptions = {
        voice: settings.accentPreference === 'shakespearean' ? 'com.apple.ttscompact.Samantha-compact' : undefined,
        rate: settings.speechRate || 1.0,
        pitch: settings.accentPreference === 'shakespearean' ? 0.8 : 1.0,
        volume: 1.0,
        onStart: () => {
          this.isSpeaking = true;
          if (onStart) onStart();
        },
        onDone: () => {
          this.isSpeaking = false;
          if (onDone) onDone();
        },
        onError: (error) => {
          this.isSpeaking = false;
          console.error('Speech error:', error);
        }
      };

      await Speech.speak(text, options);
    } catch (error) {
      console.error('Text-to-speech error:', error);
      this.isSpeaking = false;
    }
  }

  async stopSpeaking(): Promise<void> {
    try {
      await Speech.stop();
      this.isSpeaking = false;
    } catch (error) {
      console.error('Error stopping speech:', error);
    }
  }

  // Audio effects (placeholder for future implementation)
  async playLuteSound(): Promise<void> {
    // Placeholder for lute sound effect
    console.log('🎵 Playing lute sound effect...');
    // In a full implementation, this would play an actual sound file
    // using expo-av Audio.Sound
  }

  async playTranslationCompleteSound(): Promise<void> {
    // Placeholder for translation completion sound
    console.log('✨ Translation complete sound effect...');
    await this.playLuteSound();
  }

  // Getters
  get IsListening(): boolean {
    return this.isListening;
  }

  get IsSpeaking(): boolean {
    return this.isSpeaking;
  }

  // Check permissions
  async getPermissions(): Promise<boolean> => {
    try {
      const hasPermission = await Voice.hasPermission();
      return hasPermission;
    } catch (error) {
      console.error('Error checking voice permissions:', error);
      return false;
    }
  }

  async requestPermissions(): Promise<boolean> {
    try {
      const hasPermission = await Voice.requestPermissions();
      return hasPermission;
    } catch (error) {
      console.error('Error requesting voice permissions:', error);
      return false;
    }
  }

  // Cleanup
  cleanup(): void {
    this.destroyVoiceRecognition();
    if (this.isSpeaking) {
      this.stopSpeaking();
    }
  }
}

export const voiceService = new VoiceService();