import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, Injector } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { StorageService } from '@shared/services/storage.service';
import { DEFAULT_LOGO, StoreLogoService } from '@shared/services/store-logo.service';
import { FONT_PAIRS, TEXT_SIZES } from '../data/font-pairs.data';
import { THEMES } from '../data/themes.data';
import { StoreAppearance } from '../models/store-appearance.model';
import { themeVariables } from '../utils/theme-variables';

/** index.html reads this key before the first paint, so the page never flashes in old colours. */
const STYLE_KEY = 'aasmit.appearance-style';

const DEFAULT_APPEARANCE: StoreAppearance = {
  id: 'appearance',
  colors: THEMES[0].colors,
  fontPairId: FONT_PAIRS[0].id,
  textSize: 'normal',
  logoUrl: '',
  lightLogoUrl: '',
  tagline: DEFAULT_LOGO.tagline,
};

/** Colours, fonts and logo of the store. */
@Injectable({ providedIn: 'root' })
export class AppearanceService {
  private readonly records = inject(LocalCollectionService).open<StoreAppearance>(
    'store-appearance',
    [DEFAULT_APPEARANCE],
  );
  private readonly storage = inject(StorageService);
  private readonly storeLogo = inject(StoreLogoService);
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly injector = inject(Injector);

  readonly appearance = computed<StoreAppearance>(() => ({
    ...DEFAULT_APPEARANCE,
    ...this.records.all()[0],
  }));

  /** Only what differs from styles.css. */
  private readonly variables = computed(() => {
    const { colors, fontPairId, textSize } = this.appearance();
    const fonts = FONT_PAIRS.find(({ id }) => id === fontPairId) ?? FONT_PAIRS[0];
    const size = TEXT_SIZES.find(({ id }) => id === textSize);
    return {
      ...themeVariables(colors),
      ...(fonts !== FONT_PAIRS[0] && {
        '--font-heading': fonts.heading,
        '--font-base': fonts.text,
        '--heading-weight': `${fonts.headingWeight}`,
      }),
      ...(textSize !== 'normal' && size && { 'font-size': size.rootSize }),
    };
  });

  update(changes: Partial<StoreAppearance>): void {
    this.records.save({ ...this.appearance(), ...changes });
  }

  /** Shows the saved look, now and after every change. Called once, in the browser. */
  apply(): void {
    effect(
      () => {
        const style = Object.entries(this.variables())
          .map(([name, value]) => `${name}: ${value}`)
          .join('; ');
        this.document.documentElement.style.cssText = style;
        this.storage.write(STYLE_KEY, style);
        const { logoUrl: url, lightLogoUrl: lightUrl, tagline } = this.appearance();
        this.storeLogo.logo.set({ url, lightUrl, tagline });
        const deep = this.variables()['--color-brand-deep' as never] ?? '#4a0719';
        this.meta.updateTag({ name: 'theme-color', content: deep });
      },
      { injector: this.injector },
    );
  }
}
