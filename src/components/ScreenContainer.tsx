import { ReactNode } from 'react';
import { ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, gradients, spacing } from '@/constants/theme';

interface ScreenContainerProps {
  children: ReactNode;
  scroll?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  extraBottomPadding?: boolean;
}

const FLOATING_TAB_SPACE = 96;

export const ScreenContainer = ({
  children,
  scroll = true,
  contentContainerStyle,
  extraBottomPadding = true
}: ScreenContainerProps) => {
  const bottomPad = extraBottomPadding ? FLOATING_TAB_SPACE : spacing.lg;

  if (!scroll) {
    return (
      <LinearGradient colors={gradients.background} style={styles.fill}>
        <View style={[styles.base, { paddingBottom: bottomPad }, contentContainerStyle]}>{children}</View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={gradients.background} style={styles.fill}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad }, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = {
  fill: {
    flex: 1,
  },
  base: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  scroll: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.md,
  }
} as const;
