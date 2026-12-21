import { Injectable, signal } from '@angular/core';
import { SAMPLE_ACCOUNT } from '../data/account.data';
import { FAQ_TOPICS } from '../data/faq.data';
import {
  FULL_LOOK,
  HERO_SLIDES,
  MOODS,
  OFFERS,
  SAMPLE_REVIEWS,
  SHOP_PANELS,
} from '../data/home.data';
import { PRIVACY_POLICY } from '../data/privacy-policy.data';
import { TERMS_CONDITIONS } from '../data/terms-conditions.data';

/** Text and pictures for the pages. Load these signals from the API when it is ready. */
@Injectable({ providedIn: 'root' })
export class PageContentService {
  readonly heroSlides = signal(HERO_SLIDES).asReadonly();
  readonly offers = signal(OFFERS).asReadonly();
  readonly shopPanels = signal(SHOP_PANELS).asReadonly();
  readonly moods = signal(MOODS).asReadonly();
  readonly fullLook = signal(FULL_LOOK).asReadonly();
  readonly reviews = signal(SAMPLE_REVIEWS).asReadonly();
  readonly faqTopics = signal(FAQ_TOPICS).asReadonly();
  readonly privacyPolicy = signal(PRIVACY_POLICY).asReadonly();
  readonly termsConditions = signal(TERMS_CONDITIONS).asReadonly();
  readonly account = signal(SAMPLE_ACCOUNT).asReadonly();
}
