import OpenAI from 'openai';
import { Translation, TranslationDirection, LanguageDetectionResult } from '../types';
import { storageService } from './StorageService';
import { SHAKESPEAREAN_KEYWORDS, SHAKESPEAREAN_PATTERNS, API_CONFIG } from '../utils/constants';

export class TranslationService {
  private openai: OpenAI | null = null;
  private isOnline: boolean = true;

  constructor() {
    this.initializeOpenAI();
  }

  private initializeOpenAI(): void {
    const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
    if (apiKey && apiKey !== 'your_openai_api_key_here') {
      this.openai = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true // Required for client-side usage
      });
    }
  }

  // Main translation method
  async translate(
    inputText: string,
    direction: TranslationDirection,
    bardMode: boolean = false
  ): Promise<Translation> {
    try {
      // Check cache first
      const cachedTranslation = await storageService.getTranslation(inputText, direction, bardMode);
      if (cachedTranslation) {
        return { ...cachedTranslation, source: 'cached' };
      }

      // Try offline translation first
      const offlineResult = await this.translateOffline(inputText, direction, bardMode);
      let confidence = this.calculateConfidence(inputText, offlineResult);

      // If offline confidence is high enough, return it
      if (confidence >= 80) {
        const translation: Translation = {
          inputText,
          outputText: offlineResult,
          direction,
          bardMode,
          source: 'offline',
          createdAt: new Date()
        };

        await storageService.saveTranslation(translation);
        return translation;
      }

      // Otherwise, try online translation
      if (this.openai && this.isOnline) {
        try {
          const onlineResult = await this.translateOnline(inputText, direction, bardMode);
          const translation: Translation = {
            inputText,
            outputText: onlineResult,
            direction,
            bardMode,
            source: 'api',
            createdAt: new Date()
          };

          await storageService.saveTranslation(translation);
          return translation;
        } catch (onlineError) {
          console.warn('Online translation failed, using offline result:', onlineError);
        }
      }

      // Fall back to offline result
      const translation: Translation = {
        inputText,
        outputText: offlineResult,
        direction,
        bardMode,
        source: 'offline',
        createdAt: new Date()
      };

      await storageService.saveTranslation(translation);
      return translation;

    } catch (error) {
      console.error('Translation failed:', error);
      throw new Error('Translation service temporarily unavailable');
    }
  }

  // Online translation using OpenAI
  private async translateOnline(
    inputText: string,
    direction: TranslationDirection,
    bardMode: boolean
  ): Promise<string> {
    if (!this.openai) {
      throw new Error('OpenAI not initialized');
    }

    const systemPrompt = `You are a Shakespearean-English translator. Convert between Shakespearean English and Modern English.
- For Shakespearean → Modern: Preserve meaning but use contemporary language
- For Modern → Shakespearean: Use appropriate theatrical vocabulary and grammar
- For Bard Mode: Add mild theatrical enhancement (dramatic vocabulary, not rhyming)
- Always be accurate and culturally sensitive
- Respond only with the translation, no explanations`;

    const bardModeInstruction = bardMode ? 'Apply Bard Mode enhancement.' : '';
    const directionInstruction = direction === 'shakespearean_to_modern'
      ? 'Translate from Shakespearean English to Modern English.'
      : 'Translate from Modern English to Shakespearean English.';

    const userPrompt = `${directionInstruction} ${bardModeInstruction}

Text to translate: "${inputText}"`;

    const response = await this.openai.chat.completions.create({
      model: API_CONFIG.openai.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: API_CONFIG.openai.maxTokens,
      temperature: API_CONFIG.openai.temperature,
    });

    const translation = response.choices[0]?.message?.content?.trim();
    if (!translation) {
      throw new Error('No translation received from API');
    }

    return translation;
  }

  // Offline translation using dictionary and patterns
  private async translateOffline(
    inputText: string,
    direction: TranslationDirection,
    bardMode: boolean
  ): Promise<string> {
    let result = inputText;

    if (direction === 'shakespearean_to_modern') {
      result = await this.translateShakespeareanToModern(result);
    } else {
      result = await this.translateModernToShakespearean(result);
    }

    if (bardMode) {
      result = this.applyBardMode(result, direction);
    }

    return result;
  }

  private async translateShakespeareanToModern(text: string): Promise<string> {
    let result = text.toLowerCase();

    // Apply translation patterns
    const patterns = await storageService.getTranslationPatterns();
    for (const pattern of patterns) {
      try {
        const regex = new RegExp(pattern.patternRegex, 'gi');
        result = result.replace(regex, pattern.replacement);
      } catch (error) {
        console.warn(`Invalid regex pattern: ${pattern.patternName}`, error);
      }
    }

    // Replace individual words using dictionary
    const words = result.split(/\s+/);
    const translatedWords = await Promise.all(
      words.map(async (word) => {
        const cleanWord = word.replace(/[^\w]/g, '');
        const dictionaryEntry = await storageService.getShakespeareanWord(cleanWord);

        if (dictionaryEntry && dictionaryEntry.modernEquivalent) {
          return word.replace(cleanWord, dictionaryEntry.modernEquivalent);
        }
        return word;
      })
    );

    result = translatedWords.join(' ');
    return this.restoreCapitalization(text, result);
  }

  private async translateModernToShakespearean(text: string): Promise<string> {
    let result = text.toLowerCase();

    // Reverse patterns (simple word replacement for now)
    const reverseReplacements: { [key: string]: string } = {
      'you are': 'thou art',
      'you have': 'thou hast',
      'you will': 'thou shalt',
      'you do': 'thou dost',
      'your': 'thy',
      'yours': 'thine',
      'before': 'ere',
      'perhaps': 'perchance',
      'truly': 'forsooth',
      'please': 'prithee'
    };

    for (const [modern, shakespearean] of Object.entries(reverseReplacements)) {
      const regex = new RegExp(modern.replace(/\s+/g, '\\s+'), 'gi');
      result = result.replace(regex, shakespearean);
    }

    // Add -eth endings for third person verbs
    result = result.replace(/\b(\w+)(?:es|s)?\b(?=\s+(?:he|she|it)\s)/gi, '$1eth');

    return this.restoreCapitalization(text, result);
  }

  private applyBardMode(text: string, direction: TranslationDirection): string {
    if (direction === 'modern_to_shakespearean') {
      // Add some theatrical flourish
      const enhancers = [
        /^/gm, 'Hark! ',
        /$/gm, ', I prithee.',
        /\b(good|nice|great)\b/gi, 'wondrous',
        /\b(bad|terrible|awful)\b/gi, 'foul',
        /\b(very)\b/gi, 'most',
      ];

      let enhanced = text;
      for (const [pattern, replacement] of enhancers) {
        if (Math.random() > 0.5) { // Randomly apply enhancements
          enhanced = enhanced.replace(pattern, replacement as string);
        }
      }
      return enhanced;
    }

    return text;
  }

  private restoreCapitalization(original: string, translated: string): string {
    const words = translated.split(' ');
    const originalWords = original.split(' ');

    return words.map((word, index) => {
      if (originalWords[index] && originalWords[index][0] === originalWords[index][0].toUpperCase()) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    }).join(' ');
  }

  // Language detection
  detectLanguage(text: string): LanguageDetectionResult {
    const lowerText = text.toLowerCase();
    const detectedKeywords: string[] = [];
    let shakespeareanScore = 0;

    // Check for Shakespearean keywords
    for (const keyword of SHAKESPEAREAN_KEYWORDS) {
      if (lowerText.includes(keyword)) {
        detectedKeywords.push(keyword);
        shakespeareanScore += 10;
      }
    }

    // Check for Shakespearean patterns
    for (const pattern of SHAKESPEAREAN_PATTERNS) {
      const matches = lowerText.match(pattern);
      if (matches) {
        shakespeareanScore += matches.length * 5;
      }
    }

    // Calculate confidence (max 100)
    const maxPossibleScore = SHAKESPEAREAN_KEYWORDS.length * 10 + 20; // Add some buffer for patterns
    const confidence = Math.min(100, (shakespeareanScore / maxPossibleScore) * 100);

    return {
      isShakespearean: confidence > 30,
      confidence,
      detectedKeywords
    };
  }

  // Confidence calculation for offline translations
  private calculateConfidence(inputText: string, outputText: string): number {
    let confidence = 50; // Base confidence

    // Higher confidence if input contains known Shakespearean patterns
    const detection = this.detectLanguage(inputText);
    if (detection.isShakespearean) {
      confidence += detection.confidence * 0.3;
    }

    // Lower confidence for very short text
    if (inputText.trim().split(/\s+/).length < 3) {
      confidence -= 20;
    }

    // Higher confidence if output seems reasonable (basic checks)
    if (outputText && outputText.trim().length > 0) {
      confidence += 10;
    }

    return Math.max(0, Math.min(100, confidence));
  }

  // Network status management
  setOnlineStatus(isOnline: boolean): void {
    this.isOnline = isOnline;
  }

  // Batch translation for offline preparation
  async prepareOfflinePhrases(): Promise<void> {
    const commonPhrases = [
      { input: 'Wherefore art thou?', direction: 'shakespearean_to_modern' as TranslationDirection },
      { input: 'Why are you?', direction: 'modern_to_shakespearean' as TranslationDirection },
      { input: 'What\'s up?', direction: 'modern_to_shakespearean' as TranslationDirection },
      { input: 'How now, good sir?', direction: 'shakespearean_to_modern' as TranslationDirection },
      { input: 'To be or not to be', direction: 'shakespearean_to_modern' as TranslationDirection },
      { input: 'All the world\'s a stage', direction: 'shakespearean_to_modern' as TranslationDirection },
      { input: 'Fair play to you', direction: 'modern_to_shakespearean' as TranslationDirection },
      { input: 'A plague on both your houses', direction: 'shakespearean_to_modern' as TranslationDirection }
    ];

    for (const phrase of commonPhrases) {
      try {
        // Check if already cached
        const cached = await storageService.getTranslation(phrase.input, phrase.direction, false);
        if (!cached) {
          // Translate and cache
          await this.translate(phrase.input, phrase.direction, false);
        }
      } catch (error) {
        console.warn(`Failed to pre-translate phrase: ${phrase.input}`, error);
      }
    }
  }
}

export const translationService = new TranslationService();