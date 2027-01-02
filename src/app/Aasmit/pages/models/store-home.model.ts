import { ProductCardAnswer } from '@modules/products/catalog/models/product-answer.model';
import { ProductArtwork } from '@shared/models/product.model';

/** A banner as the API sends it. */
export interface BannerAnswer {
  bannerId: number;
  heading: string;
  text: string;
  actionLabel: string;
  path: string;
  backgroundColor: string;
  textColor: string;
  followsTheme: boolean;
  artworks: ProductArtwork[];
  imageUrl: string | null;
  isActive: boolean;
}

export interface HomeSectionAnswer {
  homeSectionId: number;
  kind: 'offer' | 'shop-panel' | 'mood' | 'full-look';
  title: string;
  text: string;
  actionLabel: string;
  path: string;
  artwork: ProductArtwork | null;
  imageUrl: string | null;
  products: ProductCardAnswer[];
}

export interface StoreHome {
  banners: BannerAnswer[];
  sections: HomeSectionAnswer[];
}
