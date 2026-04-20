import { useCallback, useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavigationProp, useFocusEffect, useNavigation } from '@react-navigation/native';

import { EmptyState } from '@/components/EmptyState';
import { InfoCard } from '@/components/InfoCard';
import { LaundryBookingCard } from '@/components/LaundryBookingCard';
import { NewsFeedCard } from '@/components/NewsFeedCard';
import { NoticeBanner } from '@/components/NoticeBanner';
import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionHeader } from '@/components/SectionHeader';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import { useHomeOverview } from '@/hooks/useHomeOverview';
import { useAppStore } from '@/store/useAppStore';
import { RootStackParamList } from '@/types/navigation';
import { formatDate } from '@/utils/date';

export const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const tabNavigation = useNavigation<any>();
  const { profile, upcomingBooking, activeCaseCount, unreadMessageCount } = useHomeOverview();
  const modules = useAppStore((s) => s.modules);
  const newsPosts = useAppStore((s) => s.newsPosts);
  const refreshNewsPosts = useAppStore((s) => s.refreshNewsPosts);
  const cancelLaundry = useAppStore((s) => s.cancelLaundry);
  const toggleLaundryReminder = useAppStore((s) => s.toggleLaundryReminder);

  const isBoard = profile?.role === 'styrelse' || profile?.role === 'forvaltare' || profile?.role === 'admin';

  useFocusEffect(
    useCallback(() => {
      refreshNewsPosts();
    }, [refreshNewsPosts])
  );

  const reminderText = useMemo(() => {
    if (!modules.laundry) return undefined;
    if (!profile || !upcomingBooking || !profile.notificationSettings.laundryReminderEnabled) {
      return undefined;
    }

    return `Påminnelse: Du har tvättid ${formatDate(upcomingBooking.dateKey)} (${upcomingBooking.timeBlockId}).`;
  }, [profile, upcomingBooking, modules.laundry]);

  if (!profile) {
    return null;
  }

  const quickActions = [
    modules.laundry && { label: 'Boka tvätt', icon: 'water-outline' as const, onPress: () => tabNavigation.navigate('Tvattstuga') },
    modules.cases && { label: 'Nytt ärende', icon: 'add-circle-outline' as const, onPress: () => navigation.navigate('NewCase') },
    modules.messages && { label: 'Meddelanden', icon: 'mail-outline' as const, badge: unreadMessageCount, onPress: () => tabNavigation.navigate('Meddelanden') },
    { label: 'Föreningsinfo', icon: 'information-circle-outline' as const, onPress: () => navigation.navigate('InfoPages') },
  ].filter(Boolean) as QuickActionProps[];

  return (
    <ScreenContainer>
      {reminderText ? <NoticeBanner text={reminderText} tone='info' /> : null}

      <SectionHeader title='Din översikt' />

      {modules.laundry && (
        upcomingBooking ? (
          <LaundryBookingCard
            dateKey={upcomingBooking.dateKey}
            timeBlockId={upcomingBooking.timeBlockId}
            onRemindPress={() => {
              if (!profile.notificationSettings.laundryReminderEnabled) {
                toggleLaundryReminder();
              }
            }}
            onCancelPress={() => cancelLaundry(upcomingBooking.id)}
          />
        ) : (
          <EmptyState
            title='Ingen tvättid bokad'
            description='Boka en tid i tvättstugan för att få påminnelser och bättre planering.'
          />
        )
      )}

      {modules.cases && isBoard && (
        <InfoCard>
          <Text style={styles.cardTitle}>Aktiva ärenden</Text>
          <Text style={styles.bigNumber}>{activeCaseCount}</Text>
          <Text style={styles.cardDescription}>Ärenden som inte är markerade som klara.</Text>
        </InfoCard>
      )}

      <SectionHeader
        title="Senaste nyheten"
        actionLabel={isBoard ? 'Skapa nyhet' : newsPosts.length > 0 ? 'Se alla' : undefined}
        onActionPress={
          isBoard
            ? () => navigation.navigate('NewNewsPost')
            : newsPosts.length > 0
              ? () => navigation.navigate('NewsList')
              : undefined
        }
      />
      {newsPosts.length > 0 ? (
        <View style={styles.feedGap}>
          <NewsFeedCard
            post={newsPosts[0]}
            truncated
            onPress={() => navigation.navigate('NewsDetail', { postId: newsPosts[0].id })}
          />
          <Pressable onPress={() => navigation.navigate('NewsList')} hitSlop={8}>
            <Text style={styles.seeAll}>Se alla nyheter →</Text>
          </Pressable>
        </View>
      ) : (
        <EmptyState
          title="Inga nyheter"
          description={
            isBoard
              ? 'Publicera nyheter som visas för alla boende.'
              : 'Nyheter från styrelsen visas här.'
          }
        />
      )}

      <SectionHeader title='Snabbval' />
      <View style={styles.quickGrid}>
        {quickActions.map((action) => (
          <QuickAction key={action.label} label={action.label} icon={action.icon} badge={action.badge} onPress={action.onPress} />
        ))}
      </View>
    </ScreenContainer>
  );
};

interface QuickActionProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  badge?: number;
  onPress: () => void;
}

const QuickAction = ({ label, icon, badge, onPress }: QuickActionProps) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.quickAction, { opacity: pressed ? 0.85 : 1 }]}>
    <View style={styles.quickIconWrap}>
      <View style={styles.quickIconBubble}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      {!!badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge > 99 ? '99+' : badge}</Text>
        </View>
      )}
    </View>
    <Text style={styles.quickLabel}>{label}</Text>
  </Pressable>
);

const styles = {
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700'
  },
  cardDescription: {
    color: colors.textSecondary,
    lineHeight: 19,
    fontSize: 13
  },
  bigNumber: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: '800'
  },
  feedGap: {
    gap: spacing.sm
  },
  seeAll: {
    color: colors.primary,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: spacing.xs
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  },
  quickAction: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    ...shadows.card,
  },
  quickIconWrap: {
    position: 'relative' as const,
    alignSelf: 'flex-start'
  },
  quickIconBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  badge: {
    position: 'absolute' as const,
    top: -4,
    right: -4,
    backgroundColor: colors.danger,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700' as const,
    lineHeight: 14,
  }
} as const;
