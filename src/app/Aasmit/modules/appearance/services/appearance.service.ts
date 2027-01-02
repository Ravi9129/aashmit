import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, Injector } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { StorageService } from '@shared/services/storage.service';
import { DEFAULT_LOGO, StoreLogoService } from '@shared/services/store-logo.service';
import { DEFAULT_APPEARANCE, TEXT_SIZES } from '../data/default-appearance.data';
import { AppearanceChoices, StoreAppearance } from '../models/store-appearance.model';
import { colorsOf, themeVariables } from '../utils/theme-variables';

/** Read by index.html before the app starts, so the page does not flash in other colours. */
const STYLE_KEY = 'aasmit.appearance-style';

/** Logo, colours and fonts of the whole store. */
@Injectable({ providedIn: 'root' })
export class AppearanceService {
  private readonly api = inject(ApiClient);
  private readonly storage = inject(StorageService);
  private readonly storeLogo = inject(StoreLogoService);
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly injector = inject(Injector);

  private readonly loaded = this.api.load<StoreAppearance>(
    () => '/store/appearance',
    DEFAULT_APPEARANCE,
  );
  readonly appearance = this.loaded.value;

  private readonly variables = computed<Record<string, string>>(() => {
    const appearance = this.appearance();
    const { fontPair, textSize } = appearance;
    const size = TEXT_SIZES.find(({ id }) => id === textSize);
    return {
      ...themeVariables(colorsOf(appearance)),
      ...(fontPair.headingFont !== DEFAULT_APPEARANCE.fontPair.headingFont && {
        '--font-heading': fontPair.headingFont,
        '--font-base': fontPair.textFont,
        '--heading-weight': `${fontPair.headingWeight}`,
      }),
      ...(textSize !== 'normal' && size && { 'font-size': size.rootSize }),
    };
  });

  /** Ready-made themes and fonts, for the master team. */
  choices(): ApiData<AppearanceChoices> {
    return this.api.load<AppearanceChoices>(() => '/master/appearance/choices', {
      themes: [],
      fontPairs: [],
    });
  }

  async change(changes: Partial<StoreAppearance>): Promise<void> {
    // Read again first, so the work of a colleague is not written over.
    const current = await this.api.send(this.api.get<StoreAppearance>('/master/appearance'));
    const { fontPair, ...rest } = { ...current, ...changes };
    const body = { ...rest, fontPairId: fontPair.fontPairId };
    this.loaded.set(await this.api.send(this.api.put<StoreAppearance>('/master/appearance', body)));
  }

  /** Puts the look on the page now and after every change. */
  apply(): void {
    effect(
      () => {
        const { logoUrl, lightLogoUrl, tagline } = this.appearance();
        this.storeLogo.logo.set({
          url: logoUrl ?? '',
          lightUrl: lightLogoUrl ?? '',
          tagline: tagline || DEFAULT_LOGO.tagline,
        });
        // The saved look of the last visit stays until the API has answered.
        if (!this.loaded.isLoaded()) return;
        const style = Object.entries(this.variables())
          .map(([name, value]) => `${name}: ${value}`)
          .join('; ');
        this.document.documentElement.style.cssText = style;
        this.storage.write(STYLE_KEY, style);
        const deep = this.variables()['--color-brand-deep'] ?? '#4a0719';
        this.meta.updateTag({ name: 'theme-color', content: deep });
      },
      { injector: this.injector },
    );
  }
}
