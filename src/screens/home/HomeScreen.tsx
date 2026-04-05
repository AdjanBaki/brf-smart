import { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import { BookingCard } from '@/components/BookingCard';
import { EmptyState } from '@/components/EmptyState';
import { InfoCard } from '@/components/InfoCard';
import { NoticeBanner } from '@/components/NoticeBanner';
import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionHeader } from '@/components/SectionHeader';
import { messageTypeLabel } from '@/constants/labels';
import { colors, radius, spacing } from '@/constants/theme';
import { useHomeOverview } from '@/hooks/useHomeOverview';
import { RootStackParamList } from '@/types/navigation';
import { formatDate, formatDateTime } from '@/utils/date';

export const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const tabNavigation = useNavigation<any>();
  const { profile, upcomingBooking, latestMessage, activeCaseCount } = useHomeOverview();

  const reminderText = useMemo(() => {
    if (!profile || !upcomingBooking || !profile.notificationSettings.laundryReminderEnabled) {
      return undefined;
    }

    return `Påminnelse: Du har tvättid ${formatDate(upcomingBooking.dateKey)} (${upcomingBooking.timeBlockId}).`;
  }, [profile, upcomingBooking]);

  if (!profile) {
    return null;
  }

  return (
    <ScreenContainer>
      <InfoCard>
        <Text style={styles.welcome}>Hej {profile.fullName.split(' ')[0]}</Text>
        <Text style={styles.subTitle}>{profile.brfName} • Trapphus {profile.apartment.staircase}</Text>
      </InfoCard>

      {reminderText ? <NoticeBanner text={reminderText} tone='info' /> : null}

      <SectionHeader title='Din översikt' />
      {upcomingBooking ? (
        <BookingCard
          title={`Nästa tvättid: ${formatDate(upcomingBooking.dateKey)}`}
          subtitle={`Tidsblock ${upcomingBooking.timeBlockId}`}
          statusLabel='Bokad'
          statusTone='success'
          actionLabel='Se alla bokningar'
          onActionPress={() => navigation.navigate('MyBookings')}
        />
      ) : (
        <EmptyState
          title='Ingen tvättid bokad'
          description='Boka en tid i tvättstugan för att få påminnelser och bättre planering.'
        />
      )}

      <InfoCard>
        <Text style={styles.cardTitle}>Aktiva ärenden</Text>
        <Text style={styles.bigNumber}>{activeCaseCount}</Text>
        <Text style={styles.cardDescription}>Ärenden som inte är markerade som klara.</Text>
      </InfoCard>

      <SectionHeader title='Senaste meddelande' />
      {latestMessage ? (
        <Pressable onPress={() => navigation.navigate('MessageDetail', { messageId: latestMessage.id })}>
          <InfoCard>
            <Text style={styles.cardTitle}>{latestMessage.title}</Text>
            <Text style={styles.cardDescription}>{latestMessage.body}</Text>
            <Text style={styles.meta}>
              {messageTypeLabel[latestMessage.type]} • {formatDateTime(latestMessage.sentAt)}
            </Text>
          </InfoCard>
        </Pressable>
      ) : (
        <EmptyState title='Inga meddelanden' description='Nya meddelanden från BRF visas här.' />
      )}

      <SectionHeader title='Snabbval' />
      <View style={styles.quickGrid}>
        <QuickAction label='Boka tvätt' icon='water-outline' onPress={() => tabNavigation.navigate('Tvattstuga')} />
        <QuickAction label='Nytt ärende' icon='add-circle-outline' onPress={() => navigation.navigate('NewCase')} />
        <QuickAction label='Meddelanden' icon='mail-outline' onPress={() => tabNavigation.navigate('Meddelanden')} />
        <QuickAction label='Föreningsinfo' icon='information-circle-outline' onPress={() => navigation.navigate('InfoPages')} />
      </View>
    </ScreenContainer>
  );
};

interface QuickActionProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

const QuickAction = ({ label, icon, onPress }: QuickActionProps) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.quickAction, { opacity: pressed ? 0.8 : 1 }]}>
    <Ionicons name={icon} size={18} color={colors.primary} />
    <Text style={styles.quickLabel}>{label}</Text>
  </Pressable>
);

const styles = {
  welcome: {
    color: colors.textPrimary,
    fontWeight: '800',
    fontSize: 24
  },
  subTitle: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '500'
  },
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
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600'
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  },
  quickAction: {
    width: '48%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs
  },
  quickLabel: {
    color: colors.textPrimary,
    fontWeight: '600'
  }
} as const;
