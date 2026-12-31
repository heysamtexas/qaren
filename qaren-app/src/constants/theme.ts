/**
 * Design tokens. Two themes share one shape: `modern` matches the landing page,
 * `classic` is Classic Mode (large serif text, blue links). Screens read tokens
 * through `useTheme()` and never hard-code a color or font.
 */
import { Platform } from 'react-native';

const serif = Platform.select({ ios: 'Times New Roman', default: 'serif' });
const courier = Platform.select({ ios: 'Courier New', default: 'monospace' });

export const themes = {
  modern: {
    name: 'modern',
    colors: {
      paper: '#F2F4EC', // Compliant White
      panel: '#FFFFFF',
      ink: '#11231A', // Hedge
      muted: '#5A6A60',
      lawn: '#1E7B40',
      cite: '#FF5A1F', // Citation
      onCite: '#1B0D05',
      greige: '#D3CCBC', // Agreeable Greige
      line: '#D5DACE',
      link: '#1E7B40',
    },
    fonts: {
      display: 'BricolageGrotesque_800ExtraBold',
      heading: 'BricolageGrotesque_700Bold',
      body: 'Figtree_400Regular',
      bodyMedium: 'Figtree_500Medium',
      bodyBold: 'Figtree_600SemiBold',
      mono: 'DMMono_400Regular',
    },
    scale: 1,
    radius: 14,
    capsTitles: false,
    underlineLinks: false,
  },
  classic: {
    name: 'classic',
    colors: {
      paper: '#FFFFFF',
      panel: '#FFFFFF',
      ink: '#000000',
      muted: '#222222',
      lawn: '#006400',
      cite: '#FFFF66',
      onCite: '#000000',
      greige: '#EEEEEE',
      line: '#999999',
      link: '#0000EE',
    },
    fonts: {
      display: serif,
      heading: serif,
      body: serif,
      bodyMedium: serif,
      bodyBold: serif,
      mono: courier,
    },
    scale: 1.2,
    radius: 0,
    capsTitles: true,
    underlineLinks: true,
  },
} as const;

export type ThemeName = keyof typeof themes;
export type Theme = (typeof themes)[ThemeName];

export const Spacing = { half: 2, one: 4, two: 8, three: 16, four: 24, five: 32, six: 64 } as const;

/** Brand purple from the app icon. Used for the splash and onboarding only. */
export const BrandPurple = '#4C044B';
export const BrandYellow = '#FEDC4C';
