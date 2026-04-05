import { BOOKING_RULES } from '@/constants/bookingRules';
import { BookingValidationResult, LaundryBooking } from '@/types/laundry';
import { UserProfile } from '@/types/profile';
import { getDateKeysAhead, getIsoWeekKey } from '@/utils/date';
import { makeId } from '@/utils/id';

const isBooked = (booking: LaundryBooking): boolean => booking.status == 'bokad';

export const laundryService = {
  validateBooking(params: {
    bookings: LaundryBooking[];
    dateKey: string;
    timeBlockId: string;
    profile: UserProfile;
  }): BookingValidationResult {
    const { bookings, dateKey, timeBlockId, profile } = params;

    if (profile.laundryBlocked) {
      return { ok: false, reason: 'Din lägenhet är tillfälligt spärrad för bokning på grund av upprepade uteblivna pass.' };
    }

    const allowedDateKeys = getDateKeysAhead(BOOKING_RULES.maxBookableDaysAhead);
    if (!allowedDateKeys.includes(dateKey)) {
      return { ok: false, reason: 'Vald tid ligger utanför bokningsfönstret (7 dagar).' };
    }

    const activeBookings = bookings.filter(
      (booking) =>
        booking.tenantId == profile.tenantId &&
        booking.apartmentId == profile.apartment.id &&
        isBooked(booking)
    );

    const sameDayCount = activeBookings.filter((booking) => booking.dateKey == dateKey).length;
    if (sameDayCount >= BOOKING_RULES.maxActiveBookingsPerDay) {
      return { ok: false, reason: 'Du har redan en aktiv bokning samma dag.' };
    }

    const selectedWeek = getIsoWeekKey(dateKey);
    const weekCount = activeBookings.filter((booking) => getIsoWeekKey(booking.dateKey) == selectedWeek).length;
    if (weekCount >= BOOKING_RULES.maxActiveBookingsPerWeek) {
      return { ok: false, reason: 'Du har nått maxgränsen för veckan (2 aktiva bokningar).' };
    }

    const slotTaken = bookings.some(
      (booking) =>
        booking.tenantId == profile.tenantId &&
        booking.dateKey == dateKey &&
        booking.timeBlockId == timeBlockId &&
        isBooked(booking)
    );

    if (slotTaken) {
      return { ok: false, reason: 'Tiden är redan bokad av en annan lägenhet.' };
    }

    return { ok: true };
  },

  createBooking(params: {
    dateKey: string;
    timeBlockId: string;
    profile: UserProfile;
  }): LaundryBooking {
    const nowIso = new Date().toISOString();

    return {
      id: makeId('booking'),
      tenantId: params.profile.tenantId,
      apartmentId: params.profile.apartment.id,
      createdByProfileId: params.profile.id,
      dateKey: params.dateKey,
      timeBlockId: params.timeBlockId,
      status: 'bokad',
      createdAt: nowIso,
      updatedAt: nowIso
    };
  },

  cancelBooking(bookings: LaundryBooking[], bookingId: string, profileId: string): LaundryBooking[] {
    return bookings.map((booking) => {
      if (booking.id != bookingId || booking.createdByProfileId != profileId || booking.status != 'bokad') {
        return booking;
      }

      return {
        ...booking,
        status: 'avbokad',
        updatedAt: new Date().toISOString()
      };
    });
  }
};
