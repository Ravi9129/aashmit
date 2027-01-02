import { DEFAULT_APPEARANCE } from '../data/default-appearance.data';
import { StoreAppearance, ThemeColors } from '../models/store-appearance.model';
import { contrast, mix } from './colors';

const READABLE = 4.5;

/** The dark colours that are made from the main colour. */
const deepOf = (main: string) => mix(main, '#000000', 0.4);
const inkOf = (main: string) => mix(main, '#1a1416', 0.72);

export function colorsOf({
  mainColor,
  accentColor,
  backgroundColor,
}: Pick<StoreAppearance, 'mainColor' | 'accentColor' | 'backgroundColor'>): ThemeColors {
  return { main: mainColor, accent: accentColor, background: backgroundColor };
}

export function isSameTheme(one: ThemeColors, other: ThemeColors): boolean {
  return (
    one.main === other.main && one.accent === other.accent && one.background === other.background
  );
}

/** Values for the variables in styles.css. The default theme needs none: its values are there. */
export function themeVariables(colors: ThemeColors): Record<string, string> {
  if (isSameTheme(colors, colorsOf(DEFAULT_APPEARANCE))) return {};
  const { main, accent, background } = colors;
  const ink = inkOf(main);
  const silk = `linear-gradient(115deg, transparent 20%, ${mix(accent, '#ffffff', 0.55)} 45%, ${accent} 60%, ${main} 82%)`;
  return {
    '--color-brand': main,
    '--color-brand-deep': deepOf(main),
    '--color-accent': accent,
    '--color-accent-soft': mix(accent, '#ffffff', 0.72),
    '--color-ink': ink,
    '--color-text-muted': mix(ink, '#ffffff', 0.32),
    '--color-page': background,
    '--color-surface-muted': mix(background, '#ffffff', 0.4),
    '--color-cream': mix(background, '#ffffff', 0.15),
    '--color-line': mix(background, main, 0.1),
    '--color-line-strong': mix(ink, '#ffffff', 0.5),
    '--color-on-dark-soft': mix(main, '#ffffff', 0.8),
    '--silk-start': silk,
    '--silk-end': silk,
  };
}

/** Why words would be hard to read with these colours, or null. */
export function themeProblem({ main, accent, background }: ThemeColors): string | null {
  if (contrast(main, '#ffffff') < READABLE) {
    return 'The main colour is too light. White words on it cannot be read.';
  }
  if (contrast(accent, inkOf(main)) < READABLE) {
    return 'The highlight colour is too dark. Dark words on it cannot be read.';
  }
  if (contrast(background, mix(inkOf(main), '#ffffff', 0.32)) < READABLE) {
    return 'The page colour is too dark. Words on it cannot be read.';
  }
  return null;
}
