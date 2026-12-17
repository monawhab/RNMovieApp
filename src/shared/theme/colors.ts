// Dark "cinema" palette. Screens use these names, never raw hex values.
export const colors = {
  background: '#0E0F13',
  surface: '#1A1C23',
  surfaceAlt: '#252832',
  primary: '#E50914',
  onPrimary: '#FFFFFF',
  text: '#F5F5F7',
  textMuted: '#9A9CA5',
  border: '#2E313B',
  rating: '#F5C518',
  error: '#FF5A5F',
  success: '#2ECC71',
  overlay: 'rgba(0, 0, 0, 0.6)',
} as const;

export type ColorName = keyof typeof colors;
