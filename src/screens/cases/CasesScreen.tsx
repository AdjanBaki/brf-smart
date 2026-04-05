import { Text } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import { CaseCard } from '@/components/CaseCard';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenContainer } from '@/components/ScreenContainer';
import { SectionHeader } from '@/components/SectionHeader';
import { useCurrentProfile } from '@/hooks/useCurrentProfile';
import { useAppStore } from '@/store/useAppStore';
import { RootStackParamList } from '@/types/navigation';

export const CasesScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const profile = useCurrentProfile();
  const cases = useAppStore((state) => state.cases);

  if (!profile) {
    return null;
  }

  const myCases = cases
    .filter((item) => item.tenantId == profile.tenantId && item.createdByProfileId == profile.id)
    .sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime());

  return (
    <ScreenContainer>
      <Text style={{ color: '#5A6B85' }}>AI svarar direkt på vanliga frågor. Du kan alltid eskalera till människa.</Text>
      <PrimaryButton title='Skapa nytt ärende' onPress={() => navigation.navigate('NewCase')} />

      <SectionHeader title='Mina ärenden' />
      {myCases.length == 0 ? (
        <EmptyState title='Inga ärenden ännu' description='Skapa ett ärende för felanmälan, fråga, störning eller renovering.' />
      ) : (
        myCases.map((caseItem) => (
          <CaseCard
            key={caseItem.id}
            caseItem={caseItem}
            onPress={() => navigation.navigate('CaseDetail', { caseId: caseItem.id })}
          />
        ))
      )}
    </ScreenContainer>
  );
};
