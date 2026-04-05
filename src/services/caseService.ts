import { CreateCaseInput, CaseItem, CaseRecipient, CaseStatus } from '@/types/case';
import { UserProfile } from '@/types/profile';
import { makeId } from '@/utils/id';

import { aiAssistantService } from './aiAssistantService';

const detectTechnicalUrgency = (text: string): boolean => {
  const normalized = text.toLowerCase();
  return ['vattenläcka', 'vattenlacka', 'strömavbrott', 'stromavbrott', 'elfel', 'hiss fastnat', 'brandlukt'].some((term) =>
    normalized.includes(term)
  );
};

const getRecipientFromCategory = (category: CreateCaseInput['category']): CaseRecipient => {
  if (category == 'tekniskt_fel') {
    return 'forvaltare';
  }
  if (category == 'storning' || category == 'renovering') {
    return 'styrelse';
  }
  return 'ai-assistent';
};

const createTimeline = (title: string, detail: string) => {
  const now = new Date().toISOString();
  return [
    {
      id: makeId('timeline'),
      title,
      detail,
      timestamp: now
    }
  ];
};

export const caseService = {
  createCase(input: CreateCaseInput, profile: UserProfile): CaseItem {
    const nowIso = new Date().toISOString();
    const recipient = getRecipientFromCategory(input.category);
    const aiResponse = input.category == 'faq' ? aiAssistantService.getInstantAnswer(input.description) : undefined;

    const status: CaseStatus = aiResponse ? 'under_behandling' : 'skapad';

    return {
      id: makeId('case'),
      tenantId: profile.tenantId,
      apartmentId: profile.apartment.id,
      createdByProfileId: profile.id,
      title: input.title,
      description: input.description,
      category: input.category,
      isAnonymous: input.isAnonymous,
      recipient,
      status,
      priority: detectTechnicalUrgency(input.description) ? 'akut' : 'normal',
      attachmentUri: input.attachmentUri,
      aiResponse,
      escalatedToHuman: recipient != 'ai-assistent',
      createdAt: nowIso,
      updatedAt: nowIso,
      timeline: createTimeline(
        'Ärende skapat',
        recipient == 'ai-assistent'
          ? 'AI-assistent analyserar ditt ärende.'
          : `Ärendet skickades till ${recipient == 'styrelse' ? 'styrelsen' : 'förvaltare'}.`
      )
    };
  },

  escalateToHuman(caseItem: CaseItem): CaseItem {
    const nowIso = new Date().toISOString();
    const routedRecipient: CaseRecipient = caseItem.category == 'tekniskt_fel' ? 'forvaltare' : 'styrelse';

    return {
      ...caseItem,
      recipient: routedRecipient,
      escalatedToHuman: true,
      status: 'under_behandling',
      updatedAt: nowIso,
      timeline: [
        {
          id: makeId('timeline'),
          title: 'Eskalerat till mänsklig hantering',
          detail: `Ärendet skickades vidare till ${
            routedRecipient == 'styrelse' ? 'styrelsen' : 'förvaltare'
          }.`,
          timestamp: nowIso
        },
        ...caseItem.timeline
      ]
    };
  }
};
