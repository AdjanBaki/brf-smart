import { create } from 'zustand';

import { BOOKING_RULES, TIME_BLOCKS } from '@/constants/bookingRules';
import { DEFAULT_TENANT_ID } from '@/constants/appConfig';
import { mockBookings } from '@/mocks/bookings';
import { mockCases } from '@/mocks/cases';
import { BookingValidationResult, LaundryBooking } from '@/types/laundry';
import { CreateCaseInput, CaseItem } from '@/types/case';
import { InfoPage, Message } from '@/types/message';
import { UserProfile } from '@/types/profile';
import { getDateKeysAhead, parseDateKey, toDateKey } from '@/utils/date';

import { caseService } from '@/services/caseService';
import { laundryService } from '@/services/laundryService';
import { messageService } from '@/services/messageService';
import { profileService } from '@/services/profileService';

interface AppState {
  initialized: boolean;
  loading: boolean;
  tenantId: string;
  activeProfileId: string | null;
  profiles: UserProfile[];
  bookings: LaundryBooking[];
  cases: CaseItem[];
  messages: Message[];
  infoPages: InfoPage[];
  selectedLaundryDate: string;
  lastToast?: string;
  getActiveProfile: () => UserProfile | undefined;
  initializeDemo: () => Promise<void>;
  signIn: (profileId: string) => void;
  signOut: () => void;
  setSelectedLaundryDate: (dateKey: string) => void;
  clearToast: () => void;
  getBookingValidation: (dateKey: string, timeBlockId: string) => BookingValidationResult;
  bookLaundry: (dateKey: string, timeBlockId: string) => Promise<{ ok: boolean; reason?: string }>;
  cancelLaundry: (bookingId: string) => void;
  createCase: (input: CreateCaseInput) => Promise<string | undefined>;
  escalateCase: (caseId: string) => void;
  markMessageAsRead: (messageId: string) => void;
  toggleLaundryReminder: () => void;
}

const byDateAndSlot = (left: LaundryBooking, right: LaundryBooking): number => {
  const dayComparison = parseDateKey(left.dateKey).getTime() - parseDateKey(right.dateKey).getTime();
  if (dayComparison != 0) {
    return dayComparison;
  }

  const leftIndex = TIME_BLOCKS.findIndex((slot) => slot.id == left.timeBlockId);
  const rightIndex = TIME_BLOCKS.findIndex((slot) => slot.id == right.timeBlockId);

  return leftIndex - rightIndex;
};

export const useAppStore = create<AppState>((set, get) => ({
  initialized: false,
  loading: false,
  tenantId: DEFAULT_TENANT_ID,
  activeProfileId: null,
  profiles: [],
  bookings: [],
  cases: [],
  messages: [],
  infoPages: [],
  selectedLaundryDate: toDateKey(new Date()),
  lastToast: undefined,

  getActiveProfile: () => {
    const state = get();
    return state.profiles.find((profile) => profile.id == state.activeProfileId);
  },

  async initializeDemo() {
    if (get().initialized) {
      return;
    }

    set({ loading: true });

    const tenantId = get().tenantId;

    const [profiles, messages, infoPages] = await Promise.all([
      profileService.listProfilesByTenant(tenantId),
      messageService.listMessages(tenantId),
      messageService.listInfoPages()
    ]);

    set({
      initialized: true,
      loading: false,
      profiles,
      messages,
      infoPages,
      bookings: mockBookings,
      cases: mockCases,
      selectedLaundryDate: getDateKeysAhead(BOOKING_RULES.maxBookableDaysAhead)[0]
    });
  },

  signIn(profileId) {
    set({ activeProfileId: profileId });
  },

  signOut() {
    set({ activeProfileId: null, lastToast: undefined });
  },

  setSelectedLaundryDate(dateKey) {
    set({ selectedLaundryDate: dateKey });
  },

  clearToast() {
    set({ lastToast: undefined });
  },

  getBookingValidation(dateKey, timeBlockId) {
    const profile = get().getActiveProfile();
    if (!profile) {
      return { ok: false, reason: 'Ingen aktiv profil vald.' };
    }

    return laundryService.validateBooking({
      bookings: get().bookings,
      dateKey,
      timeBlockId,
      profile
    });
  },

  async bookLaundry(dateKey, timeBlockId) {
    const profile = get().getActiveProfile();
    if (!profile) {
      return { ok: false, reason: 'Du måste vara inloggad.' };
    }

    const validation = get().getBookingValidation(dateKey, timeBlockId);
    if (!validation.ok) {
      return validation;
    }

    const booking = laundryService.createBooking({
      dateKey,
      timeBlockId,
      profile
    });

    set((state) => ({
      bookings: [...state.bookings, booking].sort(byDateAndSlot),
      lastToast: 'Bokning skapad. Påminnelse skickas innan passet.'
    }));

    return { ok: true };
  },

  cancelLaundry(bookingId) {
    const profile = get().getActiveProfile();
    if (!profile) {
      return;
    }

    set((state) => ({
      bookings: laundryService.cancelBooking(state.bookings, bookingId, profile.id),
      lastToast: 'Bokning avbokad.'
    }));
  },

  async createCase(input) {
    const profile = get().getActiveProfile();
    if (!profile) {
      return undefined;
    }

    const createdCase = caseService.createCase(input, profile);

    set((state) => ({
      cases: [createdCase, ...state.cases],
      lastToast: createdCase.aiResponse
        ? 'Ärende skapat med direkt AI-svar.'
        : 'Ärende skapat och skickat vidare.'
    }));

    return createdCase.id;
  },

  escalateCase(caseId) {
    set((state) => ({
      cases: state.cases.map((item) =>
        item.id == caseId && !item.escalatedToHuman ? caseService.escalateToHuman(item) : item
      ),
      lastToast: 'Ärendet har eskalerats till mänsklig hantering.'
    }));
  },

  markMessageAsRead(messageId) {
    const profile = get().getActiveProfile();
    if (!profile) {
      return;
    }

    set((state) => ({
      messages: messageService.markAsRead(state.messages, profile.id, messageId)
    }));
  },

  toggleLaundryReminder() {
    const profile = get().getActiveProfile();
    if (!profile) {
      return;
    }

    set((state) => ({
      profiles: state.profiles.map((item) => {
        if (item.id != profile.id) {
          return item;
        }

        return {
          ...item,
          notificationSettings: {
            ...item.notificationSettings,
            laundryReminderEnabled: !item.notificationSettings.laundryReminderEnabled
          }
        };
      }),
      lastToast: 'Notisinställningar uppdaterade.'
    }));
  }
}));
