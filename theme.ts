/**
 * HotPot design tokens — single source of truth for the customer & staff apps.
 * Values transcribed from design_handoff/hotpot-delivery-app/SPEC.md.
 *
 * Colors come in light + dark palettes that share the same keys. Components read
 * the active palette via useColors() (context/ThemeContext). `colors` (the light
 * palette) remains the default export for non-themed / static contexts.
 *
 * Build responsively (flexbox) using these tokens — never copy absolute Figma
 * pixel coordinates. Sizes here describe the intended look on a ~393–402pt phone.
 */

export interface Palette {
  // Brand
  red: string; // splash/onboarding bg, active nav icon, urgent/error accents
  redSoft: string; // soft red tint surfaces (add buttons, selected rows)
  orange: string; // solid orange accent
  orangeGradient: readonly [string, string]; // promo banner, primary CTAs (vertical)
  orangeShadow: string;

  // Surfaces
  bg: string; // app background + bottom nav
  surface: string; // elevated cards (white in light)
  card: string; // soft fills: search input, soft cards
  overlay: string; // modal scrim

  // Text
  textDark: string; // headings
  textBrown: string; // icons, secondary text, brand-tinted labels
  textMuted: string; // placeholders, captions
  onBrand: string; // text/icons on brand red/orange surfaces

  // Lines & accents
  border: string;
  yellow: string;
  tan: string;
  green: string;
  greenDeep: string;

  white: string;
  black: string;
}

export const lightColors: Palette = {
  red: '#D21403',
  redSoft: '#FCEBE9',
  orange: '#FF5A1F',
  orangeGradient: ['#AE3200', '#FF5A1F'],
  orangeShadow: 'rgba(255,90,31,0.08)',

  bg: '#FCF9F8',
  surface: '#FFFFFF',
  card: '#F6F3F2',
  overlay: 'rgba(0,0,0,0.5)',

  textDark: '#1B1C1C',
  textBrown: '#5B4038',
  textMuted: '#6B7280',
  onBrand: '#FFFFFF',

  border: '#E5E2E1',
  yellow: '#FCD53F',
  tan: '#E4BEB3',
  green: '#2ECC71',
  greenDeep: '#14AE5C',

  white: '#FFFFFF',
  black: '#000000',
};

export const darkColors: Palette = {
  red: '#FF4D3D',
  redSoft: '#3A1714',
  orange: '#FF7A45',
  orangeGradient: ['#7A2300', '#FF5A1F'],
  orangeShadow: 'rgba(255,90,31,0.18)',

  bg: '#141110',
  surface: '#211C1A',
  card: '#2A2422',
  overlay: 'rgba(0,0,0,0.65)',

  textDark: '#F5F1EF',
  textBrown: '#CDB8B0',
  textMuted: '#9A9490',
  onBrand: '#FFFFFF',

  border: '#362F2C',
  yellow: '#FCD53F',
  tan: '#7A5C53',
  green: '#2ECC71',
  greenDeep: '#27AE60',

  white: '#FFFFFF',
  black: '#000000',
};

/** Default (light) palette — for static modules that don't consume the theme. */
export const colors = lightColors;

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

/** Type scale (Plus Jakarta Sans). Pair fontFamily with fontSize/lineHeight. */
export const type = {
  bigNumeral: { fontFamily: fonts.bold, fontSize: 40, lineHeight: 46 },
  screenTitle: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 34 },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 26 },
  cardTitle: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  bodyMd: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  price: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16 },
  badge: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 14 },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  sm: 8,
  input: 12,
  card: 16,
  cardLg: 20,
  feature: 24,
  pill: 999,
} as const;

/** Soft drop shadows. Spread into a style object. */
export const shadows = {
  primary: {
    shadowColor: '#FF5A1F',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 6,
  },
  nav: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 12,
  },
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
} as const;

export const theme = { colors, lightColors, darkColors, fonts, type, spacing, radii, shadows };
export default theme;
