import { computed, inject, Injectable, signal } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { BannerService } from '@modules/banners/services/banner.service';
import { CategoryMenuService } from '@modules/products/categories/services/category-menu.service';
import { departmentPath } from '@modules/products/categories/utils/category-path';
import { faqTopics } from '../data/faq.data';
import { FULL_LOOK, MOODS, OFFERS, SAMPLE_REVIEWS, SHOP_PANELS } from '../data/home.data';
import { PRIVACY_POLICY } from '../data/privacy-policy.data';
import { termsConditions } from '../data/terms-conditions.data';

const CATEGORY_PREFIX = departmentPath('');

/** Text and pictures for the pages. Load these signals from the API when it is ready. */
@Injectable({ providedIn: 'root' })
export class PageContentService {
  private readonly settings = inject(MarketplaceSettingsService).settings;

  private readonly openCategories = inject(CategoryMenuService).pictures;
  private readonly banners = inject(BannerService).activeBanners;

  // Links to a category that is off or empty are left out.
  readonly heroSlides = computed(() => this.withOpenLinks(this.banners()));
  readonly offers = computed(() => this.withOpenLinks(OFFERS));
  readonly shopPanels = computed(() => this.withOpenLinks(SHOP_PANELS));
  readonly moods = computed(() => this.withOpenLinks(MOODS));
  readonly fullLook = signal(FULL_LOOK).asReadonly();
  readonly reviews = signal(SAMPLE_REVIEWS).asReadonly();
  readonly faqTopics = computed(() => faqTopics(this.settings()));
  readonly privacyPolicy = signal(PRIVACY_POLICY).asReadonly();
  readonly termsConditions = computed(() => termsConditions(this.settings()));

  private withOpenLinks<T extends { path: string }>(items: readonly T[]): T[] {
    return items.filter(
      ({ path }) => !path.startsWith(CATEGORY_PREFIX) || this.openCategories().has(path),
    );
  }
}
