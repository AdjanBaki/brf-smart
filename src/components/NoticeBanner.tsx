import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, gradients, radius, spacing } from '@/constants/theme';

interface NoticeBannerProps {
  text: string;
  tone?: 'info' | 'warning' | 'danger' | 'success';
}

const toneIcon: Record<NonNullable<NoticeBannerProps['tone']>, keyof typeof import('@expo/vector-icons').Ionicons.glyphMap> = {
  info: 'notifications-outline',
  warning: 'alert-circle-outline',
  danger: 'warning-outline',
  success: 'checkmark-circle-outline',
};

export const NoticeBanner = ({ text, tone = 'info' }: NoticeBannerProps) => {
  if (tone === 'info') {
    return (
      <LinearGradient
        colors={gradients.reminder}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.reminder}
      >
        <View style={styles.iconBubble}>
          <Ionicons name={toneIcon[tone]} size={18} color={colors.reminderAccent} />
        </View>
        <Text style={styles.reminderText}>{text}</Text>
      </LinearGradient>
    );
  }

  const palette = toneMap[tone];
  return (
    <View style={[styles.plain, { backgroundColor: palette.bg }]}>
      <Ionicons name={toneIcon[tone]} size={18} color={palette.text} />
      <Text style={[styles.plainText, { color: palette.text }]}>{text}</Text>
    </View>
  );
};

const toneMap: Record<'warning' | 'danger' | 'success', { bg: string; text: string }> = {
  warning: { bg: colors.warningSoft, text: colors.warning },
  danger: { bg: colors.dangerSoft, text: colors.danger },
  success: { bg: colors.successSoft, text: colors.success },
};

const styles = {
  reminder: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.sm,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
  iconBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  reminderText: {
    flex: 1,
    color: colors.reminderText,
    fontWeight: '600' as const,
    fontSize: 14,
    lineHeight: 20,
  },
  plain: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.sm,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
  },
  plainText: {
    flex: 1,
    fontWeight: '600' as const,
    fontSize: 14,
    lineHeight: 20,
  },
} as const;
