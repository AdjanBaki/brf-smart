import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';

import { colors, gradients, radius, spacing, typography } from '@/constants/theme';
import { useAppStore } from '@/store/useAppStore';
import { RootStackParamList } from '@/types/navigation';

interface GlobalTopBarProps {
  title: string;
  notificationCount?: number;
  showBack?: boolean;
  onBackPress?: () => void;
  variant?: 'home' | 'stack';
}

const getInitials = (fullName?: string): string => {
  if (!fullName) return '?';
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase() || '?';
};

const getFirstName = (fullName?: string): string => {
  if (!fullName) return '';
  return fullName.trim().split(/\s+/)[0] ?? '';
};

export const GlobalTopBar = ({
  title,
  notificationCount = 0,
  showBack,
  onBackPress,
  variant = 'stack'
}: GlobalTopBarProps) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const profile = useAppStore((s) => s.getActiveProfile());

  const initials = getInitials(profile?.fullName);
  const firstName = getFirstName(profile?.fullName);
  const hasBadge = notificationCount > 0;

  const goToProfile = () => navigation.navigate('Profile');
  const goToNotifications = () => navigation.navigate('Notifications');

  if (variant === 'home') {
    return (
      <View style={[styles.homeWrapper, { paddingTop: insets.top + 4 }]}>
        <View style={styles.homeRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Öppna profil"
            onPress={goToProfile}
            hitSlop={8}
            style={({ pressed }) => [styles.avatarTouchable, { opacity: pressed ? 0.85 : 1 }]}
          >
            <LinearGradient
              colors={gradients.avatar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarGradient}
            >
              <Text style={styles.avatarInitials}>{initials}</Text>
            </LinearGradient>
          </Pressable>

          <View style={styles.homeTextBlock}>
            <Text style={styles.homeGreeting} numberOfLines={1}>
              Hej {firstName || 'där'}
            </Text>
            {profile ? (
              <View style={styles.homeSubRow}>
                <Text style={styles.homeSubtitle} numberOfLines={1}>
                  {profile.brfName} · Trapphus {profile.apartment.staircase}
                </Text>
                <Ionicons name="chevron-down" size={14} color={colors.textSecondary} />
              </View>
            ) : null}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Notifikationer${hasBadge ? `, ${notificationCount} olästa` : ''}`}
            onPress={goToNotifications}
            hitSlop={8}
            style={({ pressed }) => [styles.bellCircle, { opacity: pressed ? 0.85 : 1 }]}
          >
            <Ionicons name="notifications-outline" size={22} color={colors.textPrimary} />
            {hasBadge ? <View style={styles.bellDot} /> : null}
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.stackWrapper, { paddingTop: insets.top }]}>
      <View style={styles.stackBar}>
        <View style={styles.stackSide}>
          {showBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Tillbaka"
              onPress={onBackPress ?? (() => navigation.goBack())}
              hitSlop={8}
              style={styles.backBtn}
            >
              <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
            </Pressable>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Öppna profil"
              onPress={goToProfile}
              hitSlop={8}
              style={styles.avatarTouchable}
            >
              <LinearGradient
                colors={gradients.avatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.avatarSmall}
              >
                <Text style={styles.avatarInitialsSmall}>{initials}</Text>
              </LinearGradient>
            </Pressable>
          )}
        </View>

        <View style={styles.stackCenter} pointerEvents="none">
          <Text style={styles.stackTitle} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <View style={[styles.stackSide, styles.stackSideRight]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Notifikationer${hasBadge ? `, ${notificationCount} olästa` : ''}`}
            onPress={goToNotifications}
            hitSlop={8}
            style={styles.bellBtn}
          >
            <Ionicons name="notifications-outline" size={22} color={colors.textPrimary} />
            {hasBadge ? <View style={styles.bellDotStack} /> : null}
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const AVATAR_HOME = 48;
const AVATAR_SMALL = 34;
const BELL_SIZE = 42;

const styles = StyleSheet.create({
  homeWrapper: {
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  homeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarTouchable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarGradient: {
    width: AVATAR_HOME,
    height: AVATAR_HOME,
    borderRadius: AVATAR_HOME / 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  avatarSmall: {
    width: AVATAR_SMALL,
    height: AVATAR_SMALL,
    borderRadius: AVATAR_SMALL / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitialsSmall: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  homeTextBlock: {
    flex: 1,
    gap: 2,
  },
  homeGreeting: {
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
    letterSpacing: typography.h1.letterSpacing,
    color: colors.textPrimary,
  },
  homeSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  homeSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  bellCircle: {
    width: BELL_SIZE,
    height: BELL_SIZE,
    borderRadius: BELL_SIZE / 2,
    backgroundColor: colors.glassFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  stackWrapper: {
    backgroundColor: colors.background,
  },
  stackBar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  stackSide: {
    width: 64,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stackSideRight: {
    justifyContent: 'flex-end',
  },
  stackCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  backBtn: {
    width: AVATAR_SMALL,
    height: AVATAR_SMALL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBtn: {
    width: AVATAR_SMALL,
    height: AVATAR_SMALL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDotStack: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
});
