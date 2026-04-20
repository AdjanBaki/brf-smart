import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '@/constants/theme';

interface TabBarIconProps {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
}

export const TabBarIcon = ({ name, focused }: TabBarIconProps) => {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.pill, focused && styles.pillActive]}>
        <Ionicons
          name={name}
          size={22}
          color={focused ? '#FFFFFF' : colors.textSecondary}
        />
      </View>
    </View>
  );
};

const styles = {
  wrapper: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    width: 48,
    height: 48,
  },
  pill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: 'transparent',
  },
  pillActive: {
    backgroundColor: colors.primary,
  },
};
