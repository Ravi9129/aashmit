import { ProductArtwork, ProductDetail } from '@shared/models/product.model';

export type ListingStatus = 'in-review' | 'live' | 'rejected' | 'hidden';
export type PromotionStatus = 'in-review' | 'active' | 'stopped';

export interface TeamProductVariant {
  productVariantId: number;
  size: string | null;
  stock: number;
}

export interface TeamProductColor {
  name: string;
  artwork: ProductArtwork;
  imageUrls: string[];
  spinImageUrls: string[];
  variants: TeamProductVariant[];
}

/** A product as its seller and the master team see it, also before shoppers can. */
export interface TeamProduct {
  productId: number;
  slug: string;
  sellerId: number;
  storeName: string;
  name: string;
  departmentSlug: string;
  categoryId: number;
  categorySlug: string;
  brandId: number;
  brandName: string;
  price: number;
  compareAtPrice: number | null;
  hsnCode: string | null;
  gstPercent: number | null;
  description: string;
  highlights: string[];
  details: ProductDetail[];
  badge: string | null;
  isCashOnDeliveryAllowed: boolean;
  colors: TeamProductColor[];
  status: ListingStatus;
  statusReason: string;
  /** A lower price for a limited time. */
  deal: { price: number; endsAt: string; isRunning: boolean } | null;
  promotionStatus: PromotionStatus | null;
  createdAt: string;
}
