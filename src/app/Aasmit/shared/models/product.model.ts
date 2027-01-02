export type ArtworkKind =
  | 'hoodie'
  | 'sweatshirt'
  | 'jacket'
  | 'shirt'
  | 't-shirt'
  | 'joggers'
  | 'chinos'
  | 'co-ord'
  | 'necklace'
  | 'earrings'
  | 'ring'
  | 'bangles'
  | 'parcel';

/** Illustration shown until a product has a real photo in `imageUrl`. */
export interface ProductArtwork {
  kind: ArtworkKind;
  color: string;
  trim: string;
  backdrop: string;
}

/** A large part of the store, such as clothing. Departments and categories are data, never code. */
export interface Department {
  /** Used in addresses. Never changes. */
  slug: string;
  label: string;
  description: string;
}

export interface Category {
  /** Unique in the whole store. Used in addresses and never changes. */
  slug: string;
  label: string;
  /** Slug of the department. */
  department: string;
  artwork: ProductArtwork;
  /** Real photo instead of the drawing. */
  imageUrl?: string;
  /** Slug of the size guide. Empty when sizes need no help. */
  sizeGuide?: string;
}

export interface ProductColor {
  name: string;
  artwork: ProductArtwork;
  /** Photos of this colour. The first one is the main picture. */
  imageUrls?: string[];
  /** Photos taken around the product in even steps, starting at the front, for the 360° view. */
  spinImageUrls?: string[];
}

/** One colour and size that can be bought, with its own stock. */
export interface ProductVariant {
  /** Unique inside the product, for example `maroon-m`. */
  id: string;
  color: string;
  size?: string;
  stock: number;
}

export interface ProductDetail {
  label: string;
  value: string;
}

export interface Product {
  /** Slug, used in addresses. */
  id: string;
  /** Number in the API. */
  productId?: number;
  name: string;
  /** Slug of the department. */
  department: string;
  categorySlug: string;
  /** Slug. Empty in a list, where only the name is known. */
  brandId: string;
  brandName?: string;
  /** Who packs and sends it. */
  sellerId: string;
  storeName?: string;
  /** Prices are in rupees. */
  price: number;
  compareAtPrice?: number;
  /** ISO date and time. Set while `price` is a limited-time deal. */
  dealEndsOn?: string;
  /** Out of 5, or 0 without reviews. */
  rating?: number;
  reviewCount?: number;
  /** Pieces bought in the last 30 days, or 0 when there are only a few. */
  soldLately?: number;
  isInStock?: boolean;
  isSponsored?: boolean;
  colorCount?: number;
  /** Slug of the size guide. */
  sizeGuide?: string;
  /** At least one, except in a list. */
  colors: ProductColor[];
  /** At least one, except in a list. */
  variants: ProductVariant[];
  description: string;
  highlights: string[];
  /** Rows of the details table, such as fabric and care. */
  details: ProductDetail[];
  /** `false` when the seller does not take cash for it. */
  cashOnDelivery?: boolean;
  badge?: string;
  /** Main photo, used on cards. */
  imageUrl?: string;
  artwork: ProductArtwork;
}
