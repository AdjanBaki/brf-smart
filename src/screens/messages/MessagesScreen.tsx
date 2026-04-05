import { NavigationProp, useNavigation } from '@react-navigation/native';

import { EmptyState } from '@/components/EmptyState';
import { MessageCard } from '@/components/MessageCard';
import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionHeader } from '@/components/SectionHeader';
import { useCurrentProfile } from '@/hooks/useCurrentProfile';
import { useAppStore } from '@/store/useAppStore';
import { RootStackParamList } from '@/types/navigation';

export const MessagesScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const profile = useCurrentProfile();
  const messages = useAppStore((state) => state.messages);

  if (!profile) {
    return null;
  }

  const filtered = messages
    .filter(
      (message) =>
        message.tenantId == profile.tenantId &&
        message.targetStaircase == profile.apartment.staircase
    )
    .sort((left, right) => new Date(right.sentAt).getTime() - new Date(left.sentAt).getTime());

  return (
    <ScreenContainer>
      <SectionHeader
        title='Meddelanden till trapphus'
        actionLabel='Föreningsinfo'
        onActionPress={() => navigation.navigate('InfoPages')}
      />

      {filtered.length == 0 ? (
        <EmptyState title='Inga meddelanden' description='Nya utskick från BRF visas här.' />
      ) : (
        filtered.map((message) => (
          <MessageCard
            key={message.id}
            message={message}
            isRead={message.readByProfileIds.includes(profile.id)}
            onPress={() => navigation.navigate('MessageDetail', { messageId: message.id })}
          />
        ))
      )}
    </ScreenContainer>
  );
};
