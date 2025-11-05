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
  const rotateValue = useRef(new Animated.Value(0)).current;
  const { glow, startGlow } = useGlowAnimation(ANIMATIONS.durations.normal);

  useEffect(() => {
    if (glowing) {
      startGlow();
    }
  }, [glowing]);

  const handlePress = () => {
    if (!disabled) {
      // Trigger rotation animation
      rotateValue.setValue(0);
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: ANIMATIONS.durations.normal,
        useNativeDriver: true,
      }).start(() => {
        rotateValue.setValue(0);
      });
      onPress();
    }
  };

  const rotation = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const scale = glow.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05],
  });

  const shadowOpacity = glow.interpolate({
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