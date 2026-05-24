import { Platform } from 'react-native';

const EVOLVIX_BLUE = '#0084FF';
const EVOLVIX_PINK = '#E966A0';
const TEXT_MUTED_DARK = '#94A3B8';
const TEXT_MUTED_LIGHT = '#64748B';

export const Colors = {
  light: {
    text: '#0F172A',
    textMuted: TEXT_MUTED_LIGHT,
    background: '#F8FAFC',
    surface: '#FFFFFF',
    card: '#F1F5F9',
    border: '#E2E8F0',
    tint: EVOLVIX_BLUE,
    icon: '#64748B',
    tabIconDefault: '#94A3B8',
    tabIconSelected: EVOLVIX_BLUE,
    gradientBtn: [EVOLVIX_BLUE, EVOLVIX_PINK],
    accentPink: EVOLVIX_PINK,
    accentBlue: EVOLVIX_BLUE,
  },
  dark: {
    text: '#FFFFFF',
    textMuted: TEXT_MUTED_DARK,
    background: '#0B0F19',
    surface: '#121826',
    card: '#1A2333',
    border: '#1E293B',
    tint: '#FFFFFF',
    icon: '#94A3B8',
    tabIconDefault: '#475569',
    tabIconSelected: EVOLVIX_BLUE,
    gradientBtn: [EVOLVIX_BLUE, EVOLVIX_PINK],
    accentPink: EVOLVIX_PINK,
    accentBlue: EVOLVIX_BLUE,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
});