import * as SQLite from 'expo-sqlite';
import { Translation, Bookmark, ShakespeareanWord, TranslationPattern, UserPreferences } from '../types';

export class StorageService {
  private db: SQLite.SQLiteDatabase | null = null;

  async initialize(): Promise<void> {
    try {
      this.db = await SQLite.openDatabaseAsync('thou2now.db');
      await this.createTables();
      await this.seedInitialData();
    } catch (error) {
      console.error('Database initialization failed:', error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // Translations cache table
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS translations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        input_hash TEXT UNIQUE,
        input_text TEXT NOT NULL,
        output_text TEXT NOT NULL,
        direction TEXT NOT NULL,
        bard_mode BOOLEAN NOT NULL DEFAULT 0,
        source TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        access_count INTEGER DEFAULT 1,
        last_accessed DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Bookmarks table
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS bookmarks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        translation_id INTEGER,
        category TEXT NOT NULL,
        user_notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (translation_id) REFERENCES translations(id)
      );
    `);

    // User preferences table
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS preferences (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Translation history table
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS translation_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        input_text TEXT NOT NULL,
        output_text TEXT NOT NULL,
        direction TEXT NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        session_id TEXT
      );
    `);

    // Shakespearean dictionary
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS shakespearean_dictionary (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        shakespearean_word TEXT UNIQUE,
        modern_equivalent TEXT NOT NULL,
        word_type TEXT NOT NULL,
        context_usage TEXT,
        example_phrase TEXT,
        frequency_score INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Translation patterns
    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS translation_patterns (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pattern_name TEXT UNIQUE,
        pattern_regex TEXT NOT NULL,
        replacement TEXT NOT NULL,
        description TEXT,
        priority INTEGER DEFAULT 1
      );
    `);

    // Create indexes for performance
    await this.db.execAsync(`
      CREATE INDEX IF NOT EXISTS idx_translations_input_hash ON translations(input_hash);
      CREATE INDEX IF NOT EXISTS idx_translations_direction ON translations(direction);
      CREATE INDEX IF NOT EXISTS idx_bookmarks_category ON bookmarks(category);
      CREATE INDEX IF NOT EXISTS idx_history_timestamp ON translation_history(timestamp);
      CREATE INDEX IF NOT EXISTS idx_dictionary_word ON shakespearean_dictionary(shakespearean_word);
    `);
  }

  private async seedInitialData(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // Check if data already exists
    const existingWords = await this.db.getFirstAsyncAsync(`
      SELECT COUNT(*) as count FROM shakespearean_dictionary
    `);

    if (existingWords?.count > 0) {
      return; // Data already seeded
    }

    // Seed basic Shakespearean dictionary
    const basicWords: Omit<ShakespeareanWord, 'frequencyScore'>[] = [
      { shakespeareanWord: 'thou', modernEquivalent: 'you', wordType: 'pronoun', contextUsage: 'subject' },
      { shakespeareanWord: 'thee', modernEquivalent: 'you', wordType: 'pronoun', contextUsage: 'object' },
      { shakespeareanWord: 'thy', modernEquivalent: 'your', wordType: 'pronoun', contextUsage: 'possessive' },
      { shakespeareanWord: 'thine', modernEquivalent: 'yours', wordType: 'pronoun', contextUsage: 'possessive' },
      { shakespeareanWord: 'art', modernEquivalent: 'are', wordType: 'verb', contextUsage: 'second person' },
      { shakespeareanWord: 'hath', modernEquivalent: 'has', wordType: 'verb', contextUsage: 'third person' },
      { shakespeareanWord: 'doth', modernEquivalent: 'does', wordType: 'verb', contextUsage: 'third person' },
      { shakespeareanWord: 'dost', modernEquivalent: 'do', wordType: 'verb', contextUsage: 'second person' },
      { shakespeareanWord: 'wherefore', modernEquivalent: 'why', wordType: 'adverb', contextUsage: 'question' },
      { shakespeareanWord: 'perchance', modernEquivalent: 'perhaps', wordType: 'adverb', contextUsage: 'possibility' },
      { shakespeareanWord: 'alas', modernEquivalent: 'unfortunately', wordType: 'interjection', contextUsage: 'sadness' },
      { shakespeareanWord: 'prithee', modernEquivalent: 'please', wordType: 'interjection', contextUsage: 'request' },
      { shakespeareanWord: 'forsooth', modernEquivalent: 'truly', wordType: 'adverb', contextUsage: 'emphasis' },
      { shakespeareanWord: 'verily', modernEquivalent: 'truly', wordType: 'adverb', contextUsage: 'certainty' },
      { shakespeareanWord: 'anon', modernEquivalent: 'soon', wordType: 'adverb', contextUsage: 'time' },
      { shakespeareanWord: 'ere', modernEquivalent: 'before', wordType: 'preposition', contextUsage: 'time' },
      { shakespeareanWord: 'hence', modernEquivalent: 'therefore', wordType: 'adverb', contextUsage: 'conclusion' },
      { shakespeareanWord: 'whence', modernEquivalent: 'from where', wordType: 'adverb', contextUsage: 'origin' },
      { shakespeareanWord: 'hither', modernEquivalent: 'here', wordType: 'adverb', contextUsage: 'direction' },
      { shakespeareanWord: 'thither', modernEquivalent: 'there', wordType: 'adverb', contextUsage: 'direction' },
      { shakespeareanWord: 'betwixt', modernEquivalent: 'between', wordType: 'preposition', contextUsage: 'position' },
      { shakespeareanWord: 'whilst', modernEquivalent: 'while', wordType: 'conjunction', contextUsage: 'time' },
      { shakespeareanWord: 'unto', modernEquivalent: 'to', wordType: 'preposition', contextUsage: 'direction' },
      { shakespeareanWord: 'fair', modernEquivalent: 'beautiful', wordType: 'adjective', contextUsage: 'appearance' },
      { shakespeareanWord: 'foul', modernEquivalent: 'ugly', wordType: 'adjective', contextUsage: 'appearance' },
      { shakespeareanWord: 'comely', modernEquivalent: 'pretty', wordType: 'adjective', contextUsage: 'appearance' },
      { shakespeareanWord: 'wondrous', modernEquivalent: 'wonderful', wordType: 'adjective', contextUsage: 'admiration' },
      { shakespeareanWord: 'sundry', modernEquivalent: 'various', wordType: 'adjective', contextUsage: 'variety' }
    ];

    for (const word of basicWords) {
      await this.db.runAsync(`
        INSERT INTO shakespearean_dictionary (shakespearean_word, modern_equivalent, word_type, context_usage, frequency_score)
        VALUES (?, ?, ?, ?, ?)
      `, word.shakespeareanWord, word.modernEquivalent, word.wordType, word.contextUsage || '', 5);
    }

    // Seed translation patterns
    const patterns: Omit<TranslationPattern, 'id'>[] = [
      { patternName: 'eth_to_s', patternRegex: '\\b(\\w+)eth\\b', replacement: '$1s', description: 'Remove -eth verb endings', priority: 1 },
      { patternName: 'est_to', patternRegex: '\\b(\\w+)est\\b', replacement: '$1', description: 'Remove -est verb endings', priority: 1 },
      { patternName: 'thou_to_you', patternRegex: '\\bthou\\b', replacement: 'you', description: 'Replace thou with you', priority: 1 },
      { patternName: 'thee_to_you', patternRegex: '\\bthee\\b', replacement: 'you', description: 'Replace thee with you', priority: 1 },
      { patternName: 'thy_to_your', patternRegex: '\\bthy\\b', replacement: 'your', description: 'Replace thy with your', priority: 1 },
      { patternName: 'thine_to_yours', patternRegex: '\\bthine\\b', replacement: 'yours', description: 'Replace thine with yours', priority: 1 },
      { patternName: 'art_to_are', patternRegex: '\\bart\\b', replacement: 'are', description: 'Replace art with are', priority: 1 },
      { patternName: 'hath_to_has', patternRegex: '\\bhath\\b', replacement: 'has', description: 'Replace hath with has', priority: 1 },
      { patternName: 'doth_to_does', patternRegex: '\\bdoth\\b', replacement: 'does', description: 'Replace doth with does', priority: 1 },
      { patternName: 'dost_to_do', patternRegex: '\\bdost\\b', replacement: 'do', description: 'Replace dost with do', priority: 1 }
    ];

    for (const pattern of patterns) {
      await this.db.runAsync(`
        INSERT INTO translation_patterns (pattern_name, pattern_regex, replacement, description, priority)
        VALUES (?, ?, ?, ?, ?)
      `, pattern.patternName, pattern.patternRegex, pattern.replacement, pattern.description, pattern.priority);
    }

    // Seed default preferences
    const defaultPreferences = {
      bardModeEnabled: 'false',
      autoTranslate: 'true',
      showCharacterCount: 'true',
      speechRate: '1.0',
      accentPreference: 'modern',
      autoPlay: 'false'
    };

    for (const [key, value] of Object.entries(defaultPreferences)) {
      await this.db.runAsync(`
        INSERT OR IGNORE INTO preferences (key, value) VALUES (?, ?)
      `, key, value);
    }
  }

  // Translation methods
  async saveTranslation(translation: Omit<Translation, 'id' | 'createdAt'>): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const inputHash = await this.generateInputHash(translation.inputText, translation.direction, translation.bardMode);

    await this.db.runAsync(`
      INSERT OR REPLACE INTO translations (input_hash, input_text, output_text, direction, bard_mode, source, created_at, access_count, last_accessed)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, inputHash, translation.inputText, translation.outputText, translation.direction, translation.bardMode, translation.source, new Date().toISOString(), 1, new Date().toISOString());
  }

  async getTranslation(inputText: string, direction: string, bardMode: boolean): Promise<Translation | null> {
    if (!this.db) throw new Error('Database not initialized');

    const inputHash = await this.generateInputHash(inputText, direction, bardMode);

    const result = await this.db.getFirstAsyncAsync(`
      SELECT * FROM translations WHERE input_hash = ?
    `, inputHash);

    if (result) {
      // Update access count and last accessed
      await this.db.runAsync(`
        UPDATE translations
        SET access_count = access_count + 1, last_accessed = ?
        WHERE id = ?
      `, new Date().toISOString(), result.id);
    }

    return result as Translation | null;
  }

  async saveToHistory(translation: Omit<Translation, 'id' | 'createdAt' | 'source' | 'accessCount'>, sessionId: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.runAsync(`
      INSERT INTO translation_history (input_text, output_text, direction, session_id)
      VALUES (?, ?, ?, ?)
    `, translation.inputText, translation.outputText, translation.direction, sessionId);
  }

  // Bookmark methods
  async addBookmark(bookmark: Omit<Bookmark, 'id' | 'createdAt'>): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.runAsync(`
      INSERT INTO bookmarks (translation_id, category, user_notes)
      VALUES (?, ?, ?)
    `, bookmark.translationId, bookmark.category, bookmark.userNotes || '');
  }

  async getBookmarks(category?: string): Promise<Bookmark[]> {
    if (!this.db) throw new Error('Database not initialized');

    const query = category
      ? `SELECT b.*, t.input_text, t.output_text FROM bookmarks b
         JOIN translations t ON b.translation_id = t.id
         WHERE b.category = ? ORDER BY b.created_at DESC`
      : `SELECT b.*, t.input_text, t.output_text FROM bookmarks b
         JOIN translations t ON b.translation_id = t.id
         ORDER BY b.created_at DESC`;

    const params = category ? [category] : [];
    const result = await this.db.getAllAsyncAsync(query, ...params);
    return result as Bookmark[];
  }

  // Dictionary methods
  async getShakespeareanWord(word: string): Promise<ShakespeareanWord | null> {
    if (!this.db) throw new Error('Database not initialized');

    const result = await this.db.getFirstAsyncAsync(`
      SELECT * FROM shakespearean_dictionary WHERE shakespearean_word = ? OR modern_equivalent = ?
    `, word.toLowerCase(), word.toLowerCase());

    return result as ShakespeareanWord | null;
  }

  async getTranslationPatterns(): Promise<TranslationPattern[]> {
    if (!this.db) throw new Error('Database not initialized');

    const result = await this.db.getAllAsyncAsync(`
      SELECT * FROM translation_patterns ORDER BY priority ASC
    `);
    return result as TranslationPattern[];
  }

  // Preferences methods
  async getPreference(key: string): Promise<string | null> {
    if (!this.db) throw new Error('Database not initialized');

    const result = await this.db.getFirstAsyncAsync(`
      SELECT value FROM preferences WHERE key = ?
    `, key);

    return result?.value || null;
  }

  async setPreference(key: string, value: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.runAsync(`
      INSERT OR REPLACE INTO preferences (key, value, updated_at)
      VALUES (?, ?, ?)
    `, key, value, new Date().toISOString());
  }

  async getAllPreferences(): Promise<UserPreferences> {
    if (!this.db) throw new Error('Database not initialized');

    const result = await this.db.getAllAsyncAsync(`
      SELECT key, value FROM preferences
    `);

    const preferences: any = {};
    for (const row of result as any[]) {
      preferences[row.key] = row.value === 'true' ? true : row.value === 'false' ? false : row.value;
    }

    return {
      bardModeEnabled: preferences.bardModeEnabled || false,
      voiceSettings: {
        speechRate: parseFloat(preferences.speechRate) || 1.0,
        accentPreference: preferences.accentPreference || 'modern',
        autoPlay: preferences.autoPlay || false
      },
      autoTranslate: preferences.autoTranslate !== false,
      showCharacterCount: preferences.showCharacterCount !== false
    };
  }

  // Utility methods
  private async generateInputHash(inputText: string, direction: string, bardMode: boolean): Promise<string> {
    // Simple hash function for demonstration - in production, use crypto
    const crypto = require('crypto-js');
    const hashInput = `${inputText}|${direction}|${bardMode}`;
    return crypto.SHA256(hashInput).toString();
  }

  async cleanupCache(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // Remove old API translations (older than 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    await this.db.runAsync(`
      DELETE FROM translations
      WHERE source = 'api' AND created_at < ?
      AND access_count < 3
    `, sevenDaysAgo.toISOString());

    // Clean up old history (older than 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    await this.db.runAsync(`
      DELETE FROM translation_history
      WHERE timestamp < ?
    `, thirtyDaysAgo.toISOString());
  }
}

export const storageService = new StorageService();