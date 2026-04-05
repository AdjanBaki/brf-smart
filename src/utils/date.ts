export const toDateKey = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const parseDateKey = (dateKey: string): Date => {
  return new Date(`${dateKey}T00:00:00`);
};

export const addDays = (date: Date, days: number): Date => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};

export const startOfDay = (date: Date): Date => {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
};

export const formatDate = (dateKey: string): string => {
  return new Intl.DateTimeFormat('sv-SE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }).format(parseDateKey(dateKey));
};

export const formatDateTime = (isoString: string): string => {
  return new Intl.DateTimeFormat('sv-SE', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(isoString));
};

export const getDateKeysAhead = (days: number): string[] => {
  const now = startOfDay(new Date());
  return Array.from({ length: days + 1 }).map((_, index) => toDateKey(addDays(now, index)));
};

export const getIsoWeekKey = (dateKey: string): string => {
  const date = parseDateKey(dateKey);
  const day = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - day + 3);
  const firstThursday = new Date(date.getFullYear(), 0, 4);
  const firstDay = (firstThursday.getDay() + 6) % 7;
  firstThursday.setDate(firstThursday.getDate() - firstDay + 3);
  const weekNo = 1 + Math.round((date.getTime() - firstThursday.getTime()) / 604800000);
  return `${date.getFullYear()}-v${String(weekNo).padStart(2, '0')}`;
};
