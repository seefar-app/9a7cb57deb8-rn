const tintColorLight = '#f97316';
const tintColorDark = '#fb923c';

export const Colors = {
  light: {
    text: '#1f2937',
    textSecondary: '#6b7280',
    textTertiary: '#9ca3af',
    background: '#ffffff',
    backgroundSecondary: '#f9fafb',
    backgroundTertiary: '#f3f4f6',
    tint: tintColorLight,
    icon: '#6b7280',
    tabIconDefault: '#9ca3af',
    tabIconSelected: tintColorLight,
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    card: '#ffffff',
    cardElevated: '#ffffff',
    // Brand colors
    primary: '#f97316',
    primaryLight: '#fed7aa',
    primaryDark: '#ea580c',
    secondary: '#fecdd3',
    secondaryDark: '#fb7185',
    accent: '#f59e0b',
    accentLight: '#fef3c7',
    // Semantic colors
    success: '#22c55e',
    successLight: '#dcfce7',
    warning: '#f59e0b',
    warningLight: '#fef3c7',
    error: '#ef4444',
    errorLight: '#fee2e2',
    info: '#3b82f6',
    infoLight: '#dbeafe',
    // Transport type colors
    taxi: '#f97316',
    bus: '#8b5cf6',
    boat: '#0ea5e9',
    // Gradient
    gradientStart: '#f97316',
    gradientMiddle: '#ef4444',
    gradientEnd: '#ec4899',
  },
  dark: {
    text: '#f9fafb',
    textSecondary: '#d1d5db',
    textTertiary: '#9ca3af',
    background: '#111827',
    backgroundSecondary: '#1f2937',
    backgroundTertiary: '#374151',
    tint: tintColorDark,
    icon: '#9ca3af',
    tabIconDefault: '#6b7280',
    tabIconSelected: tintColorDark,
    border: '#374151',
    borderLight: '#4b5563',
    card: '#1f2937',
    cardElevated: '#374151',
    // Brand colors
    primary: '#fb923c',
    primaryLight: '#7c2d12',
    primaryDark: '#fdba74',
    secondary: '#881337',
    secondaryDark: '#fda4af',
    accent: '#fbbf24',
    accentLight: '#78350f',
    // Semantic colors
    success: '#4ade80',
    successLight: '#14532d',
    warning: '#fbbf24',
    warningLight: '#78350f',
    error: '#f87171',
    errorLight: '#7f1d1d',
    info: '#60a5fa',
    infoLight: '#1e3a8a',
    // Transport type colors
    taxi: '#fb923c',
    bus: '#a78bfa',
    boat: '#38bdf8',
    // Gradient
    gradientStart: '#f97316',
    gradientMiddle: '#ef4444',
    gradientEnd: '#ec4899',
  },
};

export type ColorScheme = 'light' | 'dark';
export type ThemeColors = typeof Colors.light;