import { FontPair, TextSize } from '../models/store-appearance.model';

/** All of them have the ₹ sign. A new font also needs its import in styles.css. */
export const FONT_PAIRS: readonly FontPair[] = [
  {
    id: 'newsreader',
    name: 'Newsreader and Figtree',
    heading: "'Newsreader Variable', Georgia, serif",
    text: "'Figtree Variable', system-ui, sans-serif",
    headingWeight: 500,
  },
  {
    id: 'playfair',
    name: 'Playfair Display and Mulish',
    heading: "'Playfair Display Variable', Georgia, serif",
    text: "'Mulish Variable', system-ui, sans-serif",
    headingWeight: 600,
  },
  {
    id: 'figtree',
    name: 'Figtree',
    heading: "'Figtree Variable', system-ui, sans-serif",
    text: "'Figtree Variable', system-ui, sans-serif",
    headingWeight: 650,
  },
  {
    id: 'nunito-sans',
    name: 'Nunito Sans',
    heading: "'Nunito Sans Variable', system-ui, sans-serif",
    text: "'Nunito Sans Variable', system-ui, sans-serif",
    headingWeight: 700,
  },
];

export const TEXT_SIZES: readonly { id: TextSize; label: string; rootSize: string }[] = [
  { id: 'small', label: 'Small', rootSize: '93.75%' },
  { id: 'normal', label: 'Normal', rootSize: '100%' },
  { id: 'large', label: 'Large', rootSize: '112.5%' },
];
