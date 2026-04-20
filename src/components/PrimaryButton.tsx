import { ReactNode } from 'react';
import { Pressable, Text } from 'react-native';

import { colors, radius, spacing } from '@/constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  icon?: ReactNode;
}

const variantStyles: Record<ButtonVariant, { backgroundColor: string; textColor: string; borderColor: string; borderWidth: number }> = {
  primary: {
    backgroundColor: colors.primary,
    textColor: '#FFFFFF',
    borderColor: colors.primary,
    borderWidth: 0,
  },
  secondary: {
    backgroundColor: 'transparent',
    textColor: colors.textPrimary,
    borderColor: '#D1D5DB',
    borderWidth: 1.5,
  },
  danger: {
    backgroundColor: colors.dangerSoft,
    textColor: colors.danger,
    borderColor: colors.dangerSoft,
    borderWidth: 0,
  }
};

export const PrimaryButton = ({ title, onPress, disabled = false, variant = 'primary', icon }: PrimaryButtonProps) => {
  const visual = variantStyles[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        backgroundColor: visual.backgroundColor,
        borderColor: visual.borderColor,
        borderWidth: visual.borderWidth,
        paddingVertical: 12,
        paddingHorizontal: spacing.lg,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: spacing.xs,
        opacity: disabled ? 0.45 : pressed ? 0.85 : 1
      })}
    >
      {icon}
      <Text style={{ color: visual.textColor, fontWeight: '700', fontSize: 15 }}>{title}</Text>
    </Pressable>
  );
};
