import { ProductArtwork } from '@shared/models/product.model';

export interface HeroSlide {
  id: string;
  heading: string;
  text: string;
  actionLabel: string;
  path: string;
  background: string;
  textColor: string;
  artworks: ProductArtwork[];
}

export interface Offer {
  title: string;
  text: string;
  actionLabel: string;
  path: string;
}

export interface Mood {
  title: string;
  path: string;
  artwork: ProductArtwork;
}

export interface ShopPanel {
  title: string;
  path: string;
  actionLabel: string;
  /** Four products, shown two by two. */
  productIds: string[];
}

export interface FullLook {
  heading: string;
  text: string;
  productIds: string[];
}

export interface Review {
  product: string;
  text: string;
  author: string;
  /** Out of 5. */
  rating: number;
}
