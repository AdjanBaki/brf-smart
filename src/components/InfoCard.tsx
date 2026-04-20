import { ReactNode } from 'react';
import { View } from 'react-native';

import { colors, radius, shadows, spacing } from '@/constants/theme';

interface InfoCardProps {
  children: ReactNode;
}

export const InfoCard = ({ children }: InfoCardProps) => {
  return <View style={styles.card}>{children}</View>;
};

const styles = {
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadows.card,
  }
} as const;
