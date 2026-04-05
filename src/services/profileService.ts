import { mockProfiles } from '@/mocks/profiles';
import { UserProfile } from '@/types/profile';

import { clone, withLatency } from './fakeApi';

export const profileService = {
  async listProfilesByTenant(tenantId: string): Promise<UserProfile[]> {
    const filtered = mockProfiles.filter((profile) => profile.tenantId == tenantId);
    return withLatency(clone(filtered));
  }
};
