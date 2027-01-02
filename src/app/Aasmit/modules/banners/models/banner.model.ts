import { BannerAnswer } from '@pages/models/store-home.model';

/** A slide of the home page that the master team can switch on and off. */
export interface Banner extends BannerAnswer {
  /** Smaller comes first. */
  position: number;
}

export type BannerDraft = Pick<
  Banner,
  'heading' | 'text' | 'actionLabel' | 'backgroundColor' | 'path' | 'artworks' | 'imageUrl'
>;
