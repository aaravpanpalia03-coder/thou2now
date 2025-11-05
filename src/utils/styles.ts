import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, DIMENSIONS } from './constants';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.parchment.background,
  },

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.parchment.background,
  },

  parchmentBackground: {
    backgroundColor: COLORS.parchment.background,
    borderWidth: 2,
    borderColor: COLORS.gold.primary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    shadowColor: COLORS.text.primary,
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  goldButton: {
    backgroundColor: COLORS.gold.primary,
    borderWidth: 3,
    borderColor: COLORS.text.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.text.primary,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },

  goldButtonPressed: {
    backgroundColor: COLORS.gold.secondary,
  },

  goldButtonDisabled: {
    backgroundColor: COLORS.parchment.light,
    borderColor: COLORS.text.placeholder,
    shadowOpacity: 0,
    elevation: 0,
  },

  buttonText: {
    fontSize: TYPOGRAPHY.sizes.button,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  titleText: {
    fontSize: TYPOGRAPHY.sizes.title,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },

  headerText: {
    fontSize: TYPOGRAPHY.sizes.header,
    fontWeight: TYPOGRAPHY.weights.medium,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },

  bodyText: {
    fontSize: TYPOGRAPHY.sizes.body,
    lineHeight: TYPOGRAPHY.lineHeights.relaxed,
    color: COLORS.text.primary,
  },

  secondaryText: {
    fontSize: TYPOGRAPHY.sizes.secondary,
    color: COLORS.text.secondary,
  },

  textInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.sizes.body,
    color: COLORS.text.primary,
    textAlignVertical: 'top',
    padding: SPACING.md,
    backgroundColor: COLORS.parchment.light,
    borderWidth: 2,
    borderColor: COLORS.gold.primary,
    borderRadius: BORDER_RADIUS.md,
    minHeight: DIMENSIONS.inputMinHeight,
    shadowColor: COLORS.text.primary,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  textInputFocused: {
    borderColor: COLORS.gold.secondary,
    shadowOpacity: 0.1,
    elevation: 2,
  },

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
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  swapButtonGlowing: {
    shadowOpacity: 0.8,
    elevation: 12,
  },

  iconButton: {
    width: DIMENSIONS.buttonHeight,
    height: DIMENSIONS.buttonHeight,
    borderRadius: DIMENSIONS.buttonHeight / 2,
    backgroundColor: COLORS.gold.primary,
    borderWidth: 2,
    borderColor: COLORS.text.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: SPACING.xs,
  },

  controlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    backgroundColor: 'rgba(244, 232, 208, 0.9)',
    borderTopWidth: 2,
    borderTopColor: COLORS.gold.primary,
    shadowColor: COLORS.text.primary,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },

  errorContainer: {
    backgroundColor: COLORS.status.error + '20',
    borderWidth: 1,
    borderColor: COLORS.status.error,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    margin: SPACING.md,
  },

  errorText: {
    color: COLORS.status.error,
    fontSize: TYPOGRAPHY.sizes.secondary,
    textAlign: 'center',
  },

  successContainer: {
    backgroundColor: COLORS.status.success + '20',
    borderWidth: 1,
    borderColor: COLORS.status.success,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    margin: SPACING.md,
  },

  successText: {
    color: COLORS.status.success,
    fontSize: TYPOGRAPHY.sizes.secondary,
    textAlign: 'center',
  },
});

export const createResponsiveStyleSheet = (baseWidth: number = 390) => {
  const scaleFactor = (width: number) => Math.min(width / baseWidth, 1.2);

  return (styles: any, width: number) => {
    const scale = scaleFactor(width);
    return StyleSheet.flatten([
      styles,
      {
        transform: [{ scale: scale > 1 ? 1 : scale }]
      }
    ]);
  };
};