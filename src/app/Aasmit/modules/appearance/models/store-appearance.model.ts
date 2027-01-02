/** Three colours. Every other colour of the store is made from them. */
export interface ThemeColors {
  /** Buttons, links and dark areas. */
  main: string;
  /** Highlights and the button of a banner. */
  accent: string;
  /** Behind the white blocks. */
  background: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: ThemeColors;
}

export interface FontPair {
  id: string;
  name: string;
  heading: string;
  text: string;
  headingWeight: number;
}

export type TextSize = 'small' | 'normal' | 'large';

/** How the whole store looks. Controlled by the master team. */
export interface StoreAppearance {
  id: 'appearance';
  colors: ThemeColors;
  fontPairId: string;
  textSize: TextSize;
  /** Picture as a data address. Empty shows the built-in logo. */
  logoUrl: string;
  lightLogoUrl: string;
  tagline: string;
}
