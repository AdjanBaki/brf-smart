import { mockInfoPages, mockMessages } from '@/mocks/messages';
import { InfoPage, Message } from '@/types/message';

import { clone, withLatency } from './fakeApi';

export const messageService = {
  async listMessages(tenantId: string): Promise<Message[]> {
    const filtered = mockMessages.filter((message) => message.tenantId == tenantId);
    return withLatency(clone(filtered));
  },

  async listInfoPages(): Promise<InfoPage[]> {
    return withLatency(clone(mockInfoPages), 180);
  },

  markAsRead(messages: Message[], profileId: string, messageId: string): Message[] {
    return messages.map((message) => {
      if (message.id != messageId) {
        return message;
      }

      if (message.readByProfileIds.includes(profileId)) {
        return message;
      }

      return {
        ...message,
        readByProfileIds: [...message.readByProfileIds, profileId]
      };
    });
  }
};
