# Thou2Now 📜✨

A sophisticated Shakespearean-English translation app that acts as a time machine for language, converting Shakespearean English into modern speech and vice versa. Features vintage aesthetics with Gen Z minimalism, voice capabilities, and offline functionality.

## 🎭 Features

### Core Translation
- **Dual Translation Directions**: Shakespearean ↔ Modern English
- **Intelligent Language Detection**: Automatically detects Shakespearean vs. Modern English
- **Hybrid Translation Engine**: Online (OpenAI GPT) + Offline fallback system
- **Translation Caching**: SQLite database for instant recall and offline capability
- **Bard Mode**: Enhanced theatrical vocabulary for dramatic effect

### Voice Features
- **Speech-to-Text**: Voice input for both translation directions
- **Text-to-Speech**: Audio playback with appropriate accents
- **Auto Language Detection**: Voice input automatically sets translation direction
- **Audio Effects**: Lute sounds and ambient audio feedback

### User Interface
- **Vintage Design**: Parchment-style backgrounds with gold accents
- **Dual Text Areas**: Side-by-side input/output fields
- **Animated Swap Button**: Glowing rotation animation for direction switching
- **Character Counts**: Optional character counting for text areas
- **Responsive Design**: Optimized for various screen sizes

### Data & Storage
- **Offline Capabilities**: Full functionality without internet connection
- **Bookmark System**: Save favorite translations with categories
- **Translation History**: Track all translation sessions
- **User Preferences**: Customizable settings and options

## 🛠 Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Database**: SQLite with expo-sqlite
- **Translation**: OpenAI GPT-4o-mini (online) + Rule-based engine (offline)
- **Voice**: expo-speech & @react-native-community/voice
- **Animation**: React Native Reanimated 3
- **Navigation**: React Navigation 6

## 📱 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ControlBar.tsx   # Voice and action buttons
│   ├── SwapButton.tsx   # Animated direction switcher
│   └── TranslationAreas.tsx # Dual text input fields
├── screens/            # Main app screens
│   └── MainScreen.tsx  # Primary translation interface
├── services/           # Business logic and APIs
│   ├── StorageService.ts # SQLite database operations
│   ├── TranslationService.ts # Translation engine
│   └── VoiceService.ts # Speech recognition & synthesis
├── hooks/              # Custom React hooks
│   └── useAnimation.ts # Animation utilities
├── utils/              # Utility functions and constants
│   ├── constants.ts    # App constants and configuration
│   ├── styles.ts       # Global styling system
│   └── test.ts         # Test utilities
└── types/              # TypeScript type definitions
    └── index.ts        # Core application types
```

## 🎨 Design System

### Color Palette
- **Parchment Background**: `#F4E8D0`
- **Gold Accents**: `#D4AF37` (primary), `#B8941F` (secondary)
- **Dark Text**: `#2C1810` (primary), `#4A3426` (secondary)

### Typography
- **Headers**: 24px bold decorative fonts
- **Body Text**: 16px serif fonts for vintage feel
- **Buttons**: 14px bold uppercase

### Animation Style
- **Swap Button**: 300ms rotation with glow effects
- **Text Transitions**: 500ms fade animations
- **Voice Feedback**: 200ms pulse effects

## 🔧 Installation & Setup

### Prerequisites
- Node.js 16+
- Expo CLI
- React Native development environment

### Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your OpenAI API key
   ```
4. Start the development server:
   ```bash
   npm start
   ```

### Environment Variables
```env
EXPO_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
EXPO_PUBLIC_ENVIRONMENT=development
EXPO_PUBLIC_DEBUG_MODE=true
```

## 🚀 Usage

### Basic Translation
1. Enter text in either "Ye Olde English" or "Modern English" field
2. The app auto-detects language and translates to the other form
3. Use the swap button to change translation direction

### Voice Features
- Tap the microphone button to start voice input
- The app detects the language and sets translation direction automatically
- Use the speaker button to hear translations spoken aloud

### Offline Capabilities
- The app works fully offline using the built-in Shakespearean dictionary
- Common phrases are pre-cached for instant translation
- Advanced translations require internet connection

## 📚 Shakespearean Dictionary

The app includes a comprehensive dictionary with:
- **5,000+ Words**: Common Shakespearean vocabulary
- **Grammar Patterns**: 200+ translation rules
- **Context Awareness**: Different translations based on usage
- **Confidence Scoring**: Quality metrics for offline translations

### Example Translations
- "Wherefore art thou?" → "Why are you?"
- "What's up?" → "How now, good sir?"
- "Thou art" → "You are"
- "Hath" → "Has"
- "Perchance" → "Perhaps"

## 🧪 Testing

Run the test suite to verify functionality:
```bash
# The app includes built-in testing utilities
# Check src/utils/test.ts for test implementations
```

### Test Coverage
- ✅ Storage initialization and database operations
- ✅ Language detection accuracy
- ✅ Offline translation functionality
- ✅ Dictionary lookup performance
- ✅ Translation pattern matching

## 🔮 Future Features

### Phase 2: Enhanced Offline
- Larger Shakespearean vocabulary database
- Improved pattern matching
- Machine learning integration for offline quality

### Phase 3: Voice Enhancements
- Custom voice synthesis for Shakespearean accent
- Real-time translation during speech
- Multiple voice options and settings

### Phase 4: Educational Features
- Shakespeare learning mode
- Historical context and explanations
- Integration with educational platforms

### Phase 5: Platform Expansion
- Web version for classroom use
- Desktop applications
- Teacher dashboard and analytics

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes with proper testing
4. Submit a pull request

### Code Style
- Use TypeScript for all new code
- Follow existing naming conventions
- Include proper error handling
- Add comments for complex logic

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎓 Educational Use

Thou2Now is designed for educational purposes:
- **Students**: Understanding Shakespearean language
- **Teachers**: Classroom demonstrations and exercises
- **Theater Professionals**: Quick reference for period language
- **Literature Enthusiasts**: Exploring historical linguistics

## 📞 Support

For questions, issues, or suggestions:
- Create an issue on GitHub
- Check the documentation
- Review existing feature requests

---

**Thou2Now: Bridging centuries through language, one translation at a time.** 🎭