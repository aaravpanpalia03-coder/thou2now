import React, { useRef, useEffect } from 'react';
import { Animated, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, DIMENSIONS, ANIMATIONS } from '../utils/constants';
import { useGlowAnimation } from '../hooks/useAnimation';

interface SwapButtonProps {
  onPress: () => void;
  disabled?: boolean;
  glowing?: boolean;
}

export const SwapButton: React.FC<SwapButtonProps> = ({
  onPress,
  disabled = false,
  glowing = false
}) => {
  const { rotateValue, scaleValue, glowValue } = useAnimation({
    rotate: [0, 180],
    scale: glowing ? [1, 1.1, 1] : [1],
    glow: glowing ? [0, 1, 0] : [0],
    duration: ANIMATIONS.durations.normal,
  });

  const handlePress = () => {
    if (!disabled) {
      // Trigger rotation animation
      rotateValue.setValue(0);
      rotateValue.animate(ANIMATIONS.durations.normal);
      onPress();
    }
  };

  const rotation = rotateValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const scale = scaleValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.1, 1],
  });

  const shadowOpacity = glowValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <TouchableOpacity
      style={[
        styles.swapButton,
        disabled && styles.swapButtonDisabled,
        {
          transform: [{ scale }, { rotate: rotation }],
          shadowOpacity,
        }
      ]}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <MaterialIcons
        name="swap-vert"
        size={DIMENSIONS.iconSize * 1.2}
        color={disabled ? COLORS.text.placeholder : COLORS.text.primary}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  swapButton: {
    width: DIMENSIONS.swapButtonSize,
    height: DIMENSIONS.swapButtonSize,
    borderRadius: DIMENSIONS.swapButtonSize / 2,
    backgroundColor: COLORS.gold.primary,
    borderWidth: 3,
    borderColor: COLORS.text.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold.primary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8,
    elevation: 8,
  },

  swapButtonDisabled: {
    backgroundColor: COLORS.parchment.light,
    borderColor: COLORS.text.placeholder,
    shadowOpacity: 0,
    elevation: 0,
  },
});