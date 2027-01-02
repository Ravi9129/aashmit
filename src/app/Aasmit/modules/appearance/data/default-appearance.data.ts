import { StoreAppearance, TextSize } from '../models/store-appearance.model';

/** The look of styles.css. It shows until the API has answered. */
export const DEFAULT_APPEARANCE: StoreAppearance = {
  mainColor: '#7a0f2e',
  accentColor: '#e2a63a',
  backgroundColor: '#f6efea',
  fontPair: {
    fontPairId: 1,
    name: 'Newsreader and Figtree',
    headingFont: "'Newsreader Variable', Georgia, serif",
    textFont: "'Figtree Variable', system-ui, sans-serif",
    headingWeight: 500,
  },
  textSize: 'normal',
  logoUrl: null,
  lightLogoUrl: null,
  tagline: '',
};

export const TEXT_SIZES: readonly { id: TextSize; label: string; rootSize: string }[] = [
  { id: 'small', label: 'Small', rootSize: '93.75%' },
  { id: 'normal', label: 'Normal', rootSize: '100%' },
  { id: 'large', label: 'Large', rootSize: '112.5%' },
];
