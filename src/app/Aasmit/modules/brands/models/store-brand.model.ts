/** A brand with something to buy. */
export interface StoreBrand {
  brandId: number;
  /** Used in the address: /brands/aasmit. */
  slug: string;
  name: string;
  description: string;
  productCount: number;
}
