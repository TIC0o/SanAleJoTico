export const theme = {
  colors: {
    primary: '#EAB308', // Amber 500 (Gold)
    primaryLight: '#FDE047',
    primaryDark: '#A16207',
    secondary: '#D946EF', // Fuchsia
    accent: '#6366F1', // Indigo
    background: '#050505', // True Black
    surface: '#121212', // Dark Gray
    surfaceLight: '#1E1E1E',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
    border: '#27272A',
    error: '#FF4136',
    success: '#32D74B',
    white: '#FFFFFF',
    black: '#000000',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  roundness: {
    sm: 12,
    md: 18,
    lg: 24,
    full: 9999,
  },
  fonts: {
    regular: 'System',
    bold: 'System', 
  },
  shadows: {
    light: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.5,
      shadowRadius: 20,
      elevation: 10,
    },
  }
};

export type Theme = typeof theme;
