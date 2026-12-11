export type ThemeId = 'classic' | 'swiss' | 'kraft' | 'slate' | 'eco';
export type ColorMode = 'light' | 'dark';

export interface ThemePalette {
  bg: string;
  glass: string;
  glassStrong: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  accentFg: string;
}

export const THEMES: Record<ThemeId, { name: string; swatch: string; light: ThemePalette; dark: ThemePalette }> = {
  classic: {
    name: 'Navbharat Classic',
    swatch: '#1E3A5F',
    light: {
      bg: '#F7F3EC',
      glass: 'rgba(255, 252, 247, 0.56)',
      glassStrong: 'rgba(250, 245, 236, 0.78)',
      surface: 'rgba(255, 255, 255, 0.76)',
      surfaceAlt: 'rgba(236, 227, 212, 0.72)',
      text: '#141B29',
      muted: '#4B5568',
      border: 'rgba(30, 58, 95, 0.18)',
      accent: '#1E3A5F',
      accentFg: '#FFFFFF',
    },
    dark: {
      bg: '#0C1320',
      glass: 'rgba(14, 22, 38, 0.58)',
      glassStrong: 'rgba(12, 19, 32, 0.78)',
      surface: 'rgba(20, 31, 52, 0.76)',
      surfaceAlt: 'rgba(30, 45, 74, 0.72)',
      text: '#F3F6FC',
      muted: '#A3B3CC',
      border: 'rgba(200, 141, 85, 0.28)',
      accent: '#C88D55',
      accentFg: '#0C1320',
    },
  },
  swiss: {
    name: 'Swiss Minimal',
    swatch: '#111111',
    light: {
      bg: '#F4F4F5',
      glass: 'rgba(255, 255, 255, 0.58)',
      glassStrong: 'rgba(244, 244, 245, 0.78)',
      surface: 'rgba(255, 255, 255, 0.80)',
      surfaceAlt: 'rgba(228, 228, 231, 0.72)',
      text: '#09090B',
      muted: '#52525B',
      border: 'rgba(9, 9, 11, 0.16)',
      accent: '#09090B',
      accentFg: '#FFFFFF',
    },
    dark: {
      bg: '#09090B',
      glass: 'rgba(15, 15, 18, 0.60)',
      glassStrong: 'rgba(9, 9, 11, 0.78)',
      surface: 'rgba(24, 24, 27, 0.78)',
      surfaceAlt: 'rgba(39, 39, 42, 0.72)',
      text: '#FAFAFA',
      muted: '#A1A1AA',
      border: 'rgba(255, 255, 255, 0.16)',
      accent: '#FAFAFA',
      accentFg: '#09090B',
    },
  },
  kraft: {
    name: 'Kraft Editorial',
    swatch: '#B45309',
    light: {
      bg: '#EFE4D4',
      glass: 'rgba(247, 237, 222, 0.56)',
      glassStrong: 'rgba(239, 225, 204, 0.78)',
      surface: 'rgba(252, 246, 237, 0.78)',
      surfaceAlt: 'rgba(225, 206, 178, 0.72)',
      text: '#2B1B10',
      muted: '#6E4E37',
      border: 'rgba(154, 74, 22, 0.24)',
      accent: '#B45309',
      accentFg: '#FFFFFF',
    },
    dark: {
      bg: '#1A110B',
      glass: 'rgba(32, 21, 14, 0.60)',
      glassStrong: 'rgba(24, 15, 9, 0.78)',
      surface: 'rgba(43, 28, 18, 0.78)',
      surfaceAlt: 'rgba(62, 41, 27, 0.72)',
      text: '#FBF3E8',
      muted: '#C7A98E',
      border: 'rgba(217, 130, 59, 0.30)',
      accent: '#E08B42',
      accentFg: '#1A110B',
    },
  },
  slate: {
    name: 'Industrial Slate',
    swatch: '#2563EB',
    light: {
      bg: '#E8EFF8',
      glass: 'rgba(240, 246, 255, 0.56)',
      glassStrong: 'rgba(229, 239, 252, 0.78)',
      surface: 'rgba(255, 255, 255, 0.78)',
      surfaceAlt: 'rgba(208, 224, 245, 0.72)',
      text: '#0B1730',
      muted: '#3B5278',
      border: 'rgba(37, 99, 235, 0.22)',
      accent: '#1D4ED8',
      accentFg: '#FFFFFF',
    },
    dark: {
      bg: '#081022',
      glass: 'rgba(13, 24, 48, 0.58)',
      glassStrong: 'rgba(8, 16, 34, 0.78)',
      surface: 'rgba(18, 32, 64, 0.78)',
      surfaceAlt: 'rgba(28, 48, 92, 0.72)',
      text: '#EFF6FF',
      muted: '#93B4E8',
      border: 'rgba(59, 130, 246, 0.30)',
      accent: '#3B82F6',
      accentFg: '#FFFFFF',
    },
  },
  eco: {
    name: 'Zero-Discharge Eco',
    swatch: '#059669',
    light: {
      bg: '#E4F2EA',
      glass: 'rgba(238, 249, 243, 0.56)',
      glassStrong: 'rgba(224, 242, 232, 0.78)',
      surface: 'rgba(252, 255, 253, 0.78)',
      surfaceAlt: 'rgba(198, 229, 211, 0.72)',
      text: '#0C291C',
      muted: '#376650',
      border: 'rgba(5, 150, 105, 0.24)',
      accent: '#047857',
      accentFg: '#FFFFFF',
    },
    dark: {
      bg: '#071711',
      glass: 'rgba(11, 32, 24, 0.58)',
      glassStrong: 'rgba(7, 23, 17, 0.78)',
      surface: 'rgba(15, 44, 33, 0.78)',
      surfaceAlt: 'rgba(22, 62, 47, 0.72)',
      text: '#ECFDF5',
      muted: '#82C4A6',
      border: 'rgba(16, 185, 129, 0.30)',
      accent: '#10B981',
      accentFg: '#061710',
    },
  },
};
