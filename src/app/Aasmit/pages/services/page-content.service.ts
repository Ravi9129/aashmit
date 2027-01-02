import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { faqTopics } from '../data/faq.data';
import { privacyPolicy } from '../data/privacy-policy.data';
import { termsConditions } from '../data/terms-conditions.data';
import { StoreDetailsService } from '@shared/services/store-details.service';

/** Texts of the help and policy pages, with the amounts of the store. */
@Injectable({ providedIn: 'root' })
export class PageContentService {
  private readonly settings = inject(MarketplaceSettingsService).settings;

  private readonly details = inject(StoreDetailsService).details;

  readonly faqTopics = computed(() => faqTopics(this.settings(), this.details()));
  readonly privacyPolicy = computed(() => privacyPolicy(this.details()));
  readonly termsConditions = computed(() => termsConditions(this.settings(), this.details()));
}
