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

export interface Product {
  id: string;
  name: string;
  department: Department;
  categorySlug: string;
  /** Prices are in rupees. */
  price: number;
  compareAtPrice?: number;
  badge?: string;
  imageUrl?: string;
  artwork: ProductArtwork;
}
