import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

interface UseAnimationProps {
  rotate?: number[];
  scale?: number[];
  glow?: number[];
  fade?: number[];
  slide?: number[];
  duration?: number;
  autoPlay?: boolean;
}

export const useAnimation = ({
  rotate = [0],
  scale = [1],
  glow = [0],
  fade = [1],
  slide = [0],
  duration = 300,
  autoPlay = false
}: UseAnimationProps = {}) => {
  const rotateValue = useRef(new Animated.Value(rotate[0])).current;
  const scaleValue = useRef(new Animated.Value(scale[0])).current;
  const glowValue = useRef(new Animated.Value(glow[0])).current;
  const fadeValue = useRef(new Animated.Value(fade[0])).current;
  const slideValue = useRef(new Animated.Value(slide[0])).current;

  useEffect(() => {
    if (autoPlay && rotate.length > 1) {
      animateValue(rotateValue, rotate, duration);
    }
  }, [autoPlay, duration, rotate.length]);

  const animateValue = (
    animatedValue: Animated.Value,
    values: number[],
    customDuration?: number
  ) => {
    if (values.length <= 1) return;

    Animated.timing(animatedValue, {
      toValue: values[1],
      duration: customDuration || duration,
      useNativeDriver: true,
    }).start();
  };

  return {
    // Legacy direct access for compatibility
    rotateValue,
    scaleValue,
    glowValue,
    fadeValue,
    slideValue,

    // Animation methods
    animate: (customDuration?: number) => {
      if (rotate.length > 1) animateValue(rotateValue, rotate, customDuration);
      if (scale.length > 1) animateValue(scaleValue, scale, customDuration);
      if (glow.length > 1) animateValue(glowValue, glow, customDuration);
      if (fade.length > 1) animateValue(fadeValue, fade, customDuration);
      if (slide.length > 1) animateValue(slideValue, slide, customDuration);
    },

    setValue: (type: string, value: number) => {
      switch (type) {
        case 'rotate':
          rotateValue.setValue(value);
          break;
        case 'scale':
          scaleValue.setValue(value);
          break;
        case 'glow':
          glowValue.setValue(value);
          break;
        case 'fade':
          fadeValue.setValue(value);
          break;
        case 'slide':
          slideValue.setValue(value);
          break;
      }
    },

    reset: () => {
      rotateValue.setValue(rotate[0]);
      scaleValue.setValue(scale[0]);
      glowValue.setValue(glow[0]);
      fadeValue.setValue(fade[0]);
      slideValue.setValue(slide[0]);
    }
  };
};

// Simplified hook for basic animations
export const usePulseAnimation = (duration: number = 1000) => {
  const { scaleValue } = useAnimation({
    scale: [1, 1.05, 1],
    duration,
  });

  const startPulse = () => {
    scaleValue.setValue(1);
    Animated.timing(scaleValue, {
      toValue: 1.05,
      duration: duration / 2,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: duration / 2,
        useNativeDriver: true,
      }).start();
    });
  };

  return { scale: scaleValue, startPulse };
};

// Hook for glowing animation
export const useGlowAnimation = (duration: number = 800) => {
  const { glowValue } = useAnimation({
    glow: [0, 1, 0],
    duration,
  });

  const startGlow = () => {
    glowValue.setValue(0);
    Animated.timing(glowValue, {
      toValue: 1,
      duration: duration / 2,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(glowValue, {
        toValue: 0,
        duration: duration / 2,
        useNativeDriver: true,
      }).start();
    });
  };

  return { glow: glowValue, startGlow };
};