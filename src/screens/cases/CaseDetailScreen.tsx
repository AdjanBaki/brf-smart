import { Text, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

import { EmptyState } from '@/components/EmptyState';
import { InfoCard } from '@/components/InfoCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenContainer } from '@/components/ScreenContainer';
import { StatusBadge } from '@/components/StatusBadge';
import { caseCategoryLabel, caseRecipientLabel, caseStatusLabel } from '@/constants/labels';
import { colors, spacing } from '@/constants/theme';
import { useAppStore } from '@/store/useAppStore';
import { RootStackParamList } from '@/types/navigation';
import { formatDateTime } from '@/utils/date';

export const CaseDetailScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'CaseDetail'>>();
  const caseItem = useAppStore((state) => state.cases.find((item) => item.id == route.params.caseId));
  const escalateCase = useAppStore((state) => state.escalateCase);

  if (!caseItem) {
    return (
      <ScreenContainer>
        <EmptyState title='Ärendet hittades inte' description='Gå tillbaka och öppna ärendet igen.' />
      </ScreenContainer>
    );
  }

  const canEscalate = caseItem.recipient == 'ai-assistent' && !caseItem.escalatedToHuman;

  return (
    <ScreenContainer>
      <InfoCard>
        <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '800' }}>{caseItem.title}</Text>
        <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>{caseItem.description}</Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          <StatusBadge label={caseStatusLabel[caseItem.status]} tone={caseItem.status == 'klar' ? 'success' : 'info'} />
          <StatusBadge label={caseCategoryLabel[caseItem.category]} tone='neutral' />
          <StatusBadge label={caseRecipientLabel[caseItem.recipient]} tone='warning' />
          <StatusBadge label={caseItem.isAnonymous ? 'Anonymt' : 'Offentligt'} tone='neutral' />
        </View>

        <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Skapad {formatDateTime(caseItem.createdAt)}</Text>
      </InfoCard>

      {caseItem.aiResponse ? (
        <InfoCard>
          <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>AI-svar</Text>
          <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>{caseItem.aiResponse}</Text>

          {canEscalate ? (
            <PrimaryButton
              title='Skicka vidare till människa'
              onPress={() => {
                escalateCase(caseItem.id);
              }}
            />
          ) : null}
        </InfoCard>
      ) : null}

      <InfoCard>
        <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Historik</Text>
        <View style={{ gap: spacing.md }}>
          {caseItem.timeline.map((item) => (
            <View key={item.id} style={{ borderLeftWidth: 2, borderLeftColor: colors.border, paddingLeft: spacing.sm }}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>{item.title}</Text>
              <Text style={{ color: colors.textSecondary }}>{item.detail}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{formatDateTime(item.timestamp)}</Text>
            </View>
          ))}
        </View>
      </InfoCard>
    </ScreenContainer>
  );
};
