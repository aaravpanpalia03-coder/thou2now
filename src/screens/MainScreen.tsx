import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Alert,
  Share,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SwapButton } from '../components/SwapButton';
import { TranslationAreas } from '../components/TranslationAreas';
import { ControlBar } from '../components/ControlBar';
import { translationService } from '../services/TranslationService';
import { voiceService } from '../services/VoiceService';
import { storageService } from '../services/StorageService';
import { usePulseAnimation, useGlowAnimation } from '../hooks/useAnimation';
import { globalStyles } from '../utils/styles';
import { COLORS, SPACING } from '../utils/constants';
import { TranslationDirection } from '../types';

const { width: screenWidth } = Dimensions.get('window');

export const MainScreen: React.FC = () => {
  const [shakespeareanText, setShakespeareanText] = useState('');
  const [modernText, setModernText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [translationDirection, setTranslationDirection] = useState<TranslationDirection>('shakespearean_to_modern');
  const [bardMode, setBardMode] = useState(false);
  const [showCharacterCount, setShowCharacterCount] = useState(true);
  const [autoTranslate, setAutoTranslate] = useState(true);

  const { scale: swapButtonScale, startPulse } = usePulseAnimation(1000);
  const { glow: swapButtonGlow, startGlow } = useGlowAnimation(800);
  const translationTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    initializeApp();
    return () => {
      cleanup();
    };
  }, []);

  useEffect(() => {
    // Auto-translate when text changes (if enabled)
    if (autoTranslate && !isTranslating) {
      const textToTranslate = translationDirection === 'shakespearean_to_modern' ? shakespeareanText : modernText;

      if (textToTranslate.trim().length > 0) {
        // Debounce translation
        if (translationTimeoutRef.current) {
          clearTimeout(translationTimeoutRef.current);
        }

        translationTimeoutRef.current = setTimeout(() => {
          handleTranslate();
        }, 1000);
      }
    }

    return () => {
      if (translationTimeoutRef.current) {
        clearTimeout(translationTimeoutRef.current);
      }
    };
  }, [shakespeareanText, modernText, autoTranslate, translationDirection]);

  const initializeApp = async () => {
    try {
      // Initialize storage and services
      await storageService.initialize();

      // Load user preferences
      const preferences = await storageService.getAllPreferences();
      setBardMode(preferences.bardModeEnabled);
      setShowCharacterCount(preferences.showCharacterCount);
      setAutoTranslate(preferences.autoTranslate);

      // Prepare offline phrases
      await translationService.prepareOfflinePhrases();

      // Check voice permissions
      const hasPermissions = await voiceService.getPermissions();
      if (!hasPermissions) {
        await voiceService.requestPermissions();
      }

      console.log('Thou2Now app initialized successfully');
    } catch (error) {
      console.error('App initialization failed:', error);
      Alert.alert('Error', 'Failed to initialize app. Some features may not work properly.');
    }
  };

  const cleanup = () => {
    if (translationTimeoutRef.current) {
      clearTimeout(translationTimeoutRef.current);
    }
    voiceService.cleanup();
  };

  const handleTranslate = async () => {
    const textToTranslate = translationDirection === 'shakespearean_to_modern' ? shakespeareanText : modernText;

    if (!textToTranslate.trim()) {
      Alert.alert('No Text', 'Please enter some text to translate.');
      return;
    }

    setIsTranslating(true);
    startGlow(); // Trigger glow animation

    try {
      const result = await translationService.translate(
        textToTranslate,
        translationDirection,
        bardMode
      );

      // Update the appropriate text field
      if (translationDirection === 'shakespearean_to_modern') {
        setModernText(result.outputText);
      } else {
        setShakespeareanText(result.outputText);
      }

      // Play completion sound
      await voiceService.playTranslationCompleteSound();

      // Reset save state
      setIsSaved(false);

    } catch (error) {
      console.error('Translation failed:', error);
      Alert.alert(
        'Translation Failed',
        'Unable to translate text. Please check your connection and try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapDirection = () => {
    const newDirection = translationDirection === 'shakespearean_to_modern'
      ? 'modern_to_shakespearean'
      : 'shakespearean_to_modern';

    // Swap text values
    const tempText = shakespeareanText;
    setShakespeareanText(modernText);
    setModernText(tempText);

    setTranslationDirection(newDirection);
    setIsSaved(false); // Reset save state
  };

  const handleVoiceInput = async () => {
    if (isVoiceActive) {
      await voiceService.stopListening();
      setIsVoiceActive(false);
      return;
    }

    try {
      setIsVoiceActive(true);
      startPulse();

      await voiceService.startListening(
        (text) => {
          // Auto-detect language and set text
          const detection = translationService.detectLanguage(text);
          if (detection.isShakespearean) {
            setShakespeareanText(text);
            setTranslationDirection('shakespearean_to_modern');
          } else {
            setModernText(text);
            setTranslationDirection('modern_to_shakespearean');
          }
        },
        (error) => {
          console.error('Voice input error:', error);
          Alert.alert('Voice Error', error);
          setIsVoiceActive(false);
        }
      );

      // Auto-stop after 5 seconds of silence
      setTimeout(() => {
        if (voiceService.IsListening) {
          voiceService.stopListening();
          setIsVoiceActive(false);
        }
      }, 5000);

    } catch (error) {
      console.error('Voice input failed:', error);
      Alert.alert('Voice Error', 'Failed to start voice recognition. Please check permissions.');
      setIsVoiceActive(false);
    }
  };

  const handlePlayTranslation = async () => {
    if (isPlaying) {
      await voiceService.stopSpeaking();
      setIsPlaying(false);
      return;
    }

    const textToPlay = translationDirection === 'shakespearean_to_modern' ? modernText : shakespeareanText;

    if (!textToPlay.trim()) {
      Alert.alert('No Text', 'There is no text to play.');
      return;
    }

    try {
      setIsPlaying(true);

      const voiceSettings = { accentPreference: translationDirection === 'shakespearean_to_modern' ? 'modern' : 'shakespearean' };

      await voiceService.speak(
        textToPlay,
        voiceSettings,
        () => console.log('Started speaking'),
        () => setIsPlaying(false)
      );

    } catch (error) {
      console.error('Speech failed:', error);
      Alert.alert('Speech Error', 'Failed to play audio.');
      setIsPlaying(false);
    }
  };

  const handleSaveTranslation = async () => {
    if (isSaved) {
      Alert.alert('Already Saved', 'This translation has already been saved.');
      return;
    }

    if (!shakespeareanText.trim() && !modernText.trim()) {
      Alert.alert('No Translation', 'There is no translation to save.');
      return;
    }

    try {
      // Save translation to cache
      await translationService.translate(
        translationDirection === 'shakespearean_to_modern' ? shakespeareanText : modernText,
        translationDirection,
        bardMode
      );

      // Add bookmark
      const lastTranslation = await storageService.getTranslation(
        translationDirection === 'shakespearean_to_modern' ? shakespeareanText : modernText,
        translationDirection,
        bardMode
      );

      if (lastTranslation) {
        await storageService.addBookmark({
          translationId: lastTranslation.id!,
          category: 'favorites'
        });
        setIsSaved(true);
        Alert.alert('Saved', 'Translation saved to favorites!');
      }

    } catch (error) {
      console.error('Save failed:', error);
      Alert.alert('Save Failed', 'Unable to save translation.');
    }
  };

  const handleShareTranslation = async () => {
    const textToShare = translationDirection === 'shakespearean_to_modern'
      ? `${shakespeareanText}\n\n→\n\n${modernText}`
      : `${modernText}\n\n→\n\n${shakespeareanText}`;

    if (!textToShare.trim()) {
      Alert.alert('No Translation', 'There is no translation to share.');
      return;
    }

    try {
      await Share.share({
        message: textToShare,
        title: 'Shakespearean Translation from Thou2Now',
      });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.parchment.background}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={globalStyles.titleText}>Thou2Now</Text>
          <Text style={styles.subtitle}>
            {translationDirection === 'shakespearean_to_modern' ? 'Shakespearean → Modern' : 'Modern → Shakespearean'}
          </Text>
        </View>

        {/* Translation Areas */}
        <TranslationAreas
          shakespeareanText={shakespeareanText}
          modernText={modernText}
          onShakespeareanChange={setShakespeareanText}
          onModernChange={setModernText}
          showCharacterCount={showCharacterCount}
          editable={!isTranslating}
        />

        {/* Swap Button */}
        <View style={styles.swapButtonContainer}>
          <SwapButton
            onPress={handleSwapDirection}
            disabled={isTranslating}
            glowing={isTranslating}
          />
        </View>

        {/* Control Bar */}
        <ControlBar
          onVoiceInput={handleVoiceInput}
          onPlayTranslation={handlePlayTranslation}
          onSaveTranslation={handleSaveTranslation}
          onShareTranslation={handleShareTranslation}
          isVoiceActive={isVoiceActive}
          isPlaying={isPlaying}
          isSaved={isSaved}
          disabled={isTranslating}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.parchment.background,
  },

  header: {
    alignItems: 'center',
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.text.secondary,
    fontStyle: 'italic',
    marginTop: SPACING.xs,
  },

  swapButtonContainer: {
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
});