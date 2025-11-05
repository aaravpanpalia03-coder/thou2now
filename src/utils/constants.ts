export const COLORS = {
  // Parchment theme colors
  parchment: {
    background: '#F4E8D0',
    light: '#FAF3E0',
    dark: '#E6D7B8'
  },
  gold: {
    primary: '#D4AF37',
    secondary: '#B8941F',
    light: '#E6D5A8',
    dark: '#8B6914'
  },
  text: {
    primary: '#2C1810',
    secondary: '#4A3426',
    light: '#6B4423',
    placeholder: '#8B6F47'
  },
  status: {
    success: '#228B22',
    warning: '#8B4513',
    error: '#A52A2A',
    info: '#4682B4'
  }
};

export const TYPOGRAPHY = {
  // Font sizes
  sizes: {
    title: 24,
    header: 18,
    body: 16,
    secondary: 14,
    caption: 12,
    button: 14
  },
  // Font weights
  weights: {
    regular: '400',
    medium: '500',
    bold: '700'
  },
  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6
  }
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 50
};

export const ANIMATIONS = {
  // Durations in milliseconds
  durations: {
    fast: 200,
    normal: 300,
    slow: 500,
    verySlow: 800
  },
  // Easing functions
  easings: {
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out'
  }
};

export const DIMENSIONS = {
  // Component dimensions
  buttonHeight: 48,
  inputMinHeight: 120,
  swapButtonSize: 60,
  iconSize: 24,
  // Screen breakpoints
  breakpoints: {
    small: 375,  // iPhone SE
    medium: 390, // iPhone standard
    large: 428,  // iPhone Plus/Max
    tablet: 768  // iPad
  }
};

export const SHAKESPEAREAN_KEYWORDS = [
  'thou', 'thee', 'thy', 'thine', 'ye', 'art', 'art', 'hath', 'doth', 'dost',
  'wherefore', 'hence', 'thence', 'whence', 'hither', 'thither', 'perchance',
  'alas', 'prithee', 'forsooth', 'verily', 'anon', 'sundry', 'ere', 'afore',
  'betwixt', 'amongst', 'whilst', 'unto', 'henceforth', 'forthwith', 'herewith'
];

export const SHAKESPEAREAN_PATTERNS = [
  /\b(\w+)eth\b/g, // Verbs ending in -eth
  /\b(\w+)est\b/g, // Second person verbs ending in -est
  /\bthou\s+(\w+)est\b/gi, // Second person with thou
  /\bthy\b/gi, // Possessive pronoun
  /\bthee\b/gi, // Object pronoun
];

export const API_CONFIG = {
  openai: {
    model: 'gpt-4o-mini',
    maxTokens: 500,
    temperature: 0.3,
    timeout: 10000
  }
};

export const CACHE_CONFIG = {
  // Time-to-live in milliseconds
  ttl: {
    apiTranslation: 7 * 24 * 60 * 60 * 1000, // 7 days
    dictionaryEntry: -1, // Permanent
    patternEntry: -1 // Permanent
  },
  // Size limits
  maxSizeMB: 50,
  cleanupThreshold: 45 // Start cleanup at 45MB
};