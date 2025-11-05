export type TranslationDirection = 'shakespearean_to_modern' | 'modern_to_shakespearean';

export interface Translation {
  id?: number;
  inputText: string;
  outputText: string;
  direction: TranslationDirection;
  bardMode: boolean;
  source: 'api' | 'offline' | 'cached';
  createdAt: Date;
  accessCount?: number;
}

export interface Bookmark {
  id?: number;
  translationId: number;
  category: 'favorites' | 'quotes' | 'insults' | 'phrases';
  userNotes?: string;
  createdAt: Date;
}

export interface ShakespeareanWord {
  shakespeareanWord: string;
  modernEquivalent: string;
  wordType: 'pronoun' | 'verb' | 'adjective' | 'noun' | 'adverb' | 'interjection' | 'preposition';
  contextUsage?: string;
  examplePhrase?: string;
  frequencyScore: number;
}

export interface TranslationPattern {
  id?: number;
  patternName: string;
  patternRegex: string;
  replacement: string;
  description: string;
  priority: number;
}

export interface VoiceSettings {
  speechRate: number;
  accentPreference: 'modern' | 'shakespearean';
  autoPlay: boolean;
}

export interface UserPreferences {
  bardModeEnabled: boolean;
  voiceSettings: VoiceSettings;
  autoTranslate: boolean;
  showCharacterCount: boolean;
}

export interface LanguageDetectionResult {
  isShakespearean: boolean;
  confidence: number;
  detectedKeywords: string[];
}