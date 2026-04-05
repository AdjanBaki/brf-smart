import { TenantRef, UserRole } from './common';

export interface Apartment {
  id: string;
  apartmentNumber: string;
  streetAddress: string;
  staircase: string;
  floor: number;
}

export interface NotificationSettings {
  laundryReminderEnabled: boolean;
  messageAlertEnabled: boolean;
}

export interface UserProfile extends TenantRef {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  apartment: Apartment;
  laundryBlocked: boolean;
  noShowCount: number;
  notificationSettings: NotificationSettings;
}
