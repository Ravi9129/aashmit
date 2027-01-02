export interface ThemeColors {
  main: string;
  accent: string;
  background: string;
}

/** Ready-made colours. */
export interface Theme {
  themeId: number;
  name: string;
  mainColor: string;
  accentColor: string;
  backgroundColor: string;
}

export interface FontPair {
  fontPairId: number;
  name: string;
  headingFont: string;
  textFont: string;
  headingWeight: number;
}

export interface AppearanceChoices {
  themes: Theme[];
  fontPairs: FontPair[];
}

export type TextSize = 'small' | 'normal' | 'large';

/** How the whole store looks. */
export interface StoreAppearance {
  mainColor: string;
  accentColor: string;
  backgroundColor: string;
  fontPair: FontPair;
  textSize: TextSize;
  /** Null shows the Aasmit logo. */
  logoUrl: string | null;
  lightLogoUrl: string | null;
  tagline: string;
}
