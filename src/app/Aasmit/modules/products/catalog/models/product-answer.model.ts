import { ProductArtwork, ProductDetail } from '@shared/models/product.model';

/** A product in a list, as the API sends it. */
export interface ProductCardAnswer {
  productId: number;
  slug: string;
  name: string;
  brandName: string;
  departmentSlug: string;
  categorySlug: string;
  price: number;
  compareAtPrice: number | null;
  dealEndsAt: string | null;
  rating: number;
  reviewCount: number;
  badge: string | null;
  imageUrl: string | null;
  artwork: ProductArtwork;
  colorCount: number;
  isInStock: boolean;
  isSponsored: boolean;
}

export interface ProductColorAnswer {
  name: string;
  artwork: ProductArtwork;
  imageUrls: string[];
  spinImageUrls: string[];
  variants: { productVariantId: number; size: string | null; stock: number }[];
}

/** Everything about one product, as the API sends it. */
export interface ProductAnswer {
  productId: number;
  slug: string;
  store: {
    sellerId: number;
    slug: string;
    storeName: string;
    isOwnStore: boolean;
    isCashOnDeliveryAllowed: boolean;
  };
  brandSlug: string;
  brandName: string;
  name: string;
  departmentSlug: string;
  categorySlug: string;
  price: number;
  compareAtPrice: number | null;
  dealEndsAt: string | null;
  description: string;
  highlights: string[];
  details: ProductDetail[];
  rating: number;
  reviewCount: number;
  soldLately: number;
  badge: string | null;
  isCashOnDeliveryAllowed: boolean;
  colors: ProductColorAnswer[];
  sizeGuide: string | null;
}
