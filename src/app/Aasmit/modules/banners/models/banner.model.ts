import { HeroSlide } from '@pages/models/home-content.model';

/** A slide of the home page that the master team can switch on and off. */
export interface Banner extends HeroSlide {
  isActive: boolean;
}
