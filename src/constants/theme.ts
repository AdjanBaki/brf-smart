export const colors = {
  primary: '#1A3C34',
  primaryDark: '#0D2F26',
  primarySoft: '#E4EEEA',
  accent: '#D4A843',
  accentSoft: '#F7ECD1',
  background: '#FFF5EE',
  backgroundEnd: '#FDE8D8',
  surface: '#FFFFFF',
  surfaceMuted: '#FAF5EF',
  border: '#ECE3DA',
  borderSoft: '#F1E9DF',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  success: '#1F8A5B',
  successSoft: '#DFF3E8',
  warning: '#D4770B',
  warningSoft: '#FDEBD0',
  danger: '#C0392B',
  dangerSoft: '#FAE3DF',
  info: '#1A3C34',
  infoSoft: '#E4EEEA',
  neutralBadge: '#F1E9DF',
  urgentBackground: '#FDEBD0',
  reminderStart: '#FFF3E0',
  reminderEnd: '#FFE0B2',
  reminderText: '#8B5E3C',
  reminderAccent: '#E67E22',
  glassFill: 'rgba(255, 255, 255, 0.72)',
  glassBorder: 'rgba(255, 255, 255, 0.35)',
  shadow: '#1A1A2E'
};

export const gradients = {
  background: [colors.background, colors.backgroundEnd] as const,
  reminder: [colors.reminderStart, colors.reminderEnd] as const,
  avatar: ['#1A3C34', '#2E7D63'] as const
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999
};

export const typography = {
  h1: { fontSize: 26, fontWeight: '700' as const, letterSpacing: -0.3 },
  h2: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.2 },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyStrong: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  small: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  caption: { fontSize: 12, fontWeight: '500' as const },
  eyebrow: { fontSize: 11, fontWeight: '700' as const, letterSpacing: 1, textTransform: 'uppercase' as const }
};

export const shadows = {
  card: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 2
  },
  raised: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 28,
    elevation: 4
  },
  floating: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    elevation: 6
  }
};
