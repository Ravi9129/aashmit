import { computed, inject, Injectable } from '@angular/core';
import { HERO_SLIDES } from '@pages/data/home.data';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { Banner } from '../models/banner.model';

const DARK_TEXT = '#4a0719';
const LIGHT_TEXT = '#fff6ee';

export type BannerDraft = Pick<
  Banner,
  'heading' | 'text' | 'actionLabel' | 'background' | 'path' | 'artworks' | 'imageUrl'
>;

/** Slides at the top of the home page. */
@Injectable({ providedIn: 'root' })
export class BannerService {
  private readonly records = inject(LocalCollectionService).open<Banner>(
    'banners',
    HERO_SLIDES.map((slide) => ({ ...slide, isActive: true })),
  );

  readonly banners = this.records.all;
  readonly activeBanners = computed(() => this.banners().filter(({ isActive }) => isActive));

  add(draft: BannerDraft): void {
    this.records.save({
      ...draft,
      id: createId('BANNER'),
      textColor: this.textColor(draft),
      isActive: true,
    });
  }

  change(id: string, draft: BannerDraft): void {
    const before = this.records.find(id);
    this.records.update(id, {
      ...draft,
      textColor: this.textColor(draft),
      // An own colour no longer follows the theme.
      followsTheme: before?.followsTheme && before.background === draft.background,
    });
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }

  remove(id: string): void {
    this.records.remove(id);
  }

  /** Picks a text colour that can be read on the background. */
  private textColor({ background }: BannerDraft): string {
    const [red, green, blue] = [1, 3, 5].map((start) =>
      Number.parseInt(background.slice(start, start + 2), 16),
    );
    return red * 0.299 + green * 0.587 + blue * 0.114 < 140 ? LIGHT_TEXT : DARK_TEXT;
  }
}
