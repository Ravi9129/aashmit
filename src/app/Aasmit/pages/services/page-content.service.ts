import { computed, inject, Injectable, signal } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { BannerService } from '@modules/banners/services/banner.service';
import { faqTopics } from '../data/faq.data';
import { FULL_LOOK, MOODS, OFFERS, SAMPLE_REVIEWS, SHOP_PANELS } from '../data/home.data';
import { PRIVACY_POLICY } from '../data/privacy-policy.data';
import { termsConditions } from '../data/terms-conditions.data';

/** Text and pictures for the pages. Load these signals from the API when it is ready. */
@Injectable({ providedIn: 'root' })
export class PageContentService {
  private readonly settings = inject(MarketplaceSettingsService).settings;

  readonly heroSlides = inject(BannerService).activeBanners;
  readonly offers = signal(OFFERS).asReadonly();
  readonly shopPanels = signal(SHOP_PANELS).asReadonly();
  readonly moods = signal(MOODS).asReadonly();
  readonly fullLook = signal(FULL_LOOK).asReadonly();
  readonly reviews = signal(SAMPLE_REVIEWS).asReadonly();
  readonly faqTopics = computed(() => faqTopics(this.settings()));
  readonly privacyPolicy = signal(PRIVACY_POLICY).asReadonly();
  readonly termsConditions = computed(() => termsConditions(this.settings()));
}
