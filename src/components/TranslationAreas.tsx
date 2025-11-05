import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  NativeSyntheticEvent,
  TextInputContentSizeChangeEventData,
} from 'react-native';
import { globalStyles } from '../utils/styles';
import { COLORS, TYPOGRAPHY, SPACING } from '../utils/constants';

interface TranslationAreasProps {
  shakespeareanText: string;
  modernText: string;
  onShakespeareanChange: (text: string) => void;
  onModernChange: (text: string) => void;
  showCharacterCount?: boolean;
  editable?: boolean;
}

export const TranslationAreas: React.FC<TranslationAreasProps> = ({
  shakespeareanText,
  modernText,
  onShakespeareanChange,
  onModernChange,
  showCharacterCount = true,
  editable = true,
}) => {
  const [shakespeareanHeight, setShakespeareanHeight] = useState(120);
  const [modernHeight, setModernHeight] = useState(120);
  const shakespeareanInputRef = useRef<TextInput>(null);
  const modernInputRef = useRef<TextInput>(null);

  const handleShakespeareanSizeChange = (
    e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>
  ) => {
    const newHeight = Math.max(120, e.nativeEvent.contentSize.height);
    setShakespeareanHeight(newHeight);
  };

  const handleModernSizeChange = (
    e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>
  ) => {
    const newHeight = Math.max(120, e.nativeEvent.contentSize.height);
    setModernHeight(newHeight);
  };

  const handleShakespeareanFocus = () => {
    if (modernInputRef.current) {
      modernInputRef.current.blur();
    }
  };

  const handleModernFocus = () => {
    if (shakespeareanInputRef.current) {
      shakespeareanInputRef.current.blur();
    }
  };

  const getCharacterCountColor = (text: string) => {
    if (text.length === 0) return COLORS.text.placeholder;
    if (text.length > 500) return COLORS.status.error;
    if (text.length > 400) return COLORS.status.warning;
    return COLORS.text.secondary;
  };

  return (
    <View style={styles.container}>
      {/* Shakespearean Input Area */}
      <View style={styles.textAreaContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.areaLabel}>Ye Olde English</Text>
          {showCharacterCount && (
            <Text style={[styles.characterCount, { color: getCharacterCountColor(shakespeareanText) }]}>
              {shakespeareanText.length}/500
            </Text>
          )}
        </View>
        <TextInput
          ref={shakespeareanInputRef}
          style={[
            globalStyles.textInput,
            styles.textArea,
            { height: shakespeareanHeight },
            !editable && styles.textAreaDisabled
          ]}
          multiline
          textAlignVertical="top"
          placeholder="Enter Shakespearean text here..."
          placeholderTextColor={COLORS.text.placeholder}
          value={shakespeareanText}
          onChangeText={onShakespeareanChange}
          onFocus={handleShakespeareanFocus}
          editable={editable}
          onContentSizeChange={handleShakespeareanSizeChange}
          maxLength={500}
        />
        {editable && shakespeareanText.length === 0 && (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>
              Wherefore art thou Romeo?
            </Text>
            <Text style={styles.placeholderSubtext}>
              Try a classic Shakespearean phrase
            </Text>
          </View>
        )}
      </View>

      {/* Modern Input Area */}
      <View style={styles.textAreaContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.areaLabel}>Modern English</Text>
          {showCharacterCount && (
            <Text style={[styles.characterCount, { color: getCharacterCountColor(modernText) }]}>
              {modernText.length}/500
            </Text>
          )}
        </View>
        <TextInput
          ref={modernInputRef}
          style={[
            globalStyles.textInput,
            styles.textArea,
            { height: modernHeight },
            !editable && styles.textAreaDisabled
          ]}
          multiline
          textAlignVertical="top"
          placeholder="Enter modern text here..."
          placeholderTextColor={COLORS.text.placeholder}
          value={modernText}
          onChangeText={onModernChange}
          onFocus={handleModernFocus}
          editable={editable}
          onContentSizeChange={handleModernSizeChange}
          maxLength={500}
        />
        {editable && modernText.length === 0 && (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>
              Why are you Romeo?
            </Text>
            <Text style={styles.placeholderSubtext}>
              Type something modern to translate
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.lg,
  },

  textAreaContainer: {
    flex: 1,
    position: 'relative',
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },

  areaLabel: {
    fontSize: TYPOGRAPHY.sizes.header,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.text.primary,
  },

  characterCount: {
    fontSize: TYPOGRAPHY.sizes.caption,
    fontFamily: 'monospace',
  },

  textArea: {
    flex: 1,
    backgroundColor: COLORS.parchment.light,
    borderWidth: 2,
    borderColor: COLORS.gold.primary,
    borderRadius: 12,
    padding: SPACING.md,
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.primary,
    lineHeight: TYPOGRAPHY.lineHeights.relaxed,
    shadowColor: COLORS.text.primary,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  textAreaDisabled: {
    backgroundColor: COLORS.parchment.dark,
    borderColor: COLORS.text.placeholder,
    opacity: 0.7,
  },

  placeholderContainer: {
    position: 'absolute',
    top: SPACING.md + 24, // Account for header
    left: SPACING.md,
    right: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    pointerEvents: 'none',
  },

  placeholderText: {
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.placeholder,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },

  placeholderSubtext: {
    fontSize: TYPOGRAPHY.sizes.secondary,
    color: COLORS.text.placeholder,
    textAlign: 'center',
    opacity: 0.7,
  },
});