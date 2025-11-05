import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { globalStyles } from '../utils/styles';
import { COLORS, DIMENSIONS } from '../utils/constants';

interface ControlBarProps {
  onVoiceInput: () => void;
  onPlayTranslation: () => void;
  onSaveTranslation: () => void;
  onShareTranslation: () => void;
  isVoiceActive?: boolean;
  isPlaying?: boolean;
  isSaved?: boolean;
  disabled?: boolean;
}

export const ControlBar: React.FC<ControlBarProps> = ({
  onVoiceInput,
  onPlayTranslation,
  onSaveTranslation,
  onShareTranslation,
  isVoiceActive = false,
  isPlaying = false,
  isSaved = false,
  disabled = false,
}) => {
  return (
    <View style={globalStyles.controlBar}>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            globalStyles.iconButton,
            disabled && styles.buttonDisabled,
            isVoiceActive && styles.buttonActive,
          ]}
          onPress={onVoiceInput}
          disabled={disabled}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name={isVoiceActive ? "mic" : "mic-off"}
            size={DIMENSIONS.iconSize}
            color={disabled ? COLORS.text.placeholder :
                   isVoiceActive ? COLORS.status.error : COLORS.text.primary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            globalStyles.iconButton,
            disabled && styles.buttonDisabled,
            isPlaying && styles.buttonActive,
          ]}
          onPress={onPlayTranslation}
          disabled={disabled}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name={isPlaying ? "volume-up" : "play-arrow"}
            size={DIMENSIONS.iconSize}
            color={disabled ? COLORS.text.placeholder :
                   isPlaying ? COLORS.status.success : COLORS.text.primary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            globalStyles.iconButton,
            disabled && styles.buttonDisabled,
            isSaved && styles.buttonActive,
          ]}
          onPress={onSaveTranslation}
          disabled={disabled}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name={isSaved ? "bookmark" : "bookmark-border"}
            size={DIMENSIONS.iconSize}
            color={disabled ? COLORS.text.placeholder :
                   isSaved ? COLORS.gold.secondary : COLORS.text.primary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            globalStyles.iconButton,
            disabled && styles.buttonDisabled,
          ]}
          onPress={onShareTranslation}
          disabled={disabled}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name="share"
            size={DIMENSIONS.iconSize}
            color={disabled ? COLORS.text.placeholder : COLORS.text.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  buttonDisabled: {
    backgroundColor: COLORS.parchment.light,
    borderColor: COLORS.text.placeholder,
    opacity: 0.5,
  },

  buttonActive: {
    backgroundColor: COLORS.gold.secondary,
    shadowOpacity: 0.5,
    elevation: 10,
  },
});