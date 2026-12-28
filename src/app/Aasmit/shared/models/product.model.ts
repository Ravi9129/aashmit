export type Department = 'clothing' | 'jewellery';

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
  | 'bangles';

/** Illustration shown until a product has a real photo in `imageUrl`. */
export interface ProductArtwork {
  kind: ArtworkKind;
  color: string;
  trim: string;
  backdrop: string;
}

export interface Category {
  slug: string;
  label: string;
  department: Department;
  artwork: ProductArtwork;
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
  id: string;
  name: string;
  department: Department;
  categorySlug: string;
  brandId: string;
  /** Who packs and sends it. */
  sellerId: string;
  /** Prices are in rupees. */
  price: number;
  compareAtPrice?: number;
  /** ISO date and time. Set while `price` is a limited-time deal. */
  dealEndsOn?: string;
  /** At least one. */
  colors: ProductColor[];
  /** At least one. */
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
