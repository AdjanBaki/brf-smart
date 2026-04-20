import { GlobalTopBar } from '@/components/GlobalTopBar';
import { useAppStore } from '@/store/useAppStore';

interface AppHeaderProps {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
  variant?: 'home' | 'stack';
}

export const AppHeader = ({ title, showBack, onBackPress, variant = 'stack' }: AppHeaderProps) => {
  const profileId = useAppStore((s) => s.activeProfileId);
  const messages = useAppStore((s) => s.messages);

  const unread = profileId
    ? messages.filter((m) => !m.readByProfileIds.includes(profileId)).length
    : 0;

  return (
    <GlobalTopBar
      title={title}
      notificationCount={unread}
      showBack={showBack}
      onBackPress={onBackPress}
      variant={variant}
    />
  );
};
