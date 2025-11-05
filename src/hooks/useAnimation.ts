import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

interface AnimationValues {
  rotate?: number[];
  scale?: number[];
  glow?: number[];
  fade?: number[];
  slide?: number[];
}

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
      rotateValue.animate(duration);
    }
  }, [autoPlay, duration, rotate.length, rotateValue]);

  const createAnimatedValue = (
    animatedValue: Animated.Value,
    values: number[],
    callback?: Animated.EndCallback
  ) => {
    if (values.length <= 1) return animatedValue;

    return {
      value: animatedValue,
      animate: (customDuration?: number) => {
        Animated.timing(animatedValue, {
          toValue: values[1],
          duration: customDuration || duration,
          useNativeDriver: true,
        }).start(callback);
      },
      reset: () => {
        animatedValue.setValue(values[0]);
      },
      setValue: (value: number) => {
        animatedValue.setValue(value);
      }
    };
  };

  const rotateAnim = createAnimatedValue(rotateValue, rotate);
  const scaleAnim = createAnimatedValue(scaleValue, scale);
  const glowAnim = createAnimatedValue(glowValue, glow);
  const fadeAnim = createAnimatedValue(fadeValue, fade);
  const slideAnim = createAnimatedValue(slideValue, slide);

  return {
    rotate: rotateAnim,
    scale: scaleAnim,
    glow: glowAnim,
    fade: fadeAnim,
    slide: slideAnim,

    // Legacy direct access for compatibility
    rotateValue,
    scaleValue,
    glowValue,
    fadeValue,
    slideValue,
  };
};

// Simplified hook for basic animations
export const usePulseAnimation = (duration: number = 1000) => {
  const { scale } = useAnimation({
    scale: [1, 1.05, 1],
    duration,
  });

  const startPulse = () => {
    scale.setValue(1);
    scale.animate();

    // Repeat pulse
    const pulseInterval = setInterval(() => {
      scale.setValue(1);
      scale.animate();
    }, duration * 2);

    return () => clearInterval(pulseInterval);
  };

  return { scale, startPulse };
};

// Hook for glowing animation
export const useGlowAnimation = (duration: number = 800) => {
  const { glow } = useAnimation({
    glow: [0, 1, 0],
    duration,
  });

  const startGlow = () => {
    glow.setValue(0);
    glow.animate();
  };

  return { glow, startGlow };
};