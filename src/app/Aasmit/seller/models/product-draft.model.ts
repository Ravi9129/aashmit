export interface ColorDraft {
  name: string;
  /** Hex colour, used for the drawing and the small colour dot. */
  colorCode: string;
  /** Addresses of the photos. The first one is the main picture. */
  imageUrls: string[];
  /** Photos taken around the product, for the 360° view. */
  spinImageUrls: string[];
}

/** Values of the product form. */
export interface ProductDraft {
  name: string;
  categoryId: string;
  brandId: string;
  price: number;
  /** 0 when there is no earlier price. */
  compareAtPrice: number;
  hsnCode: string;
  /** Empty when it is not known yet. */
  gstPercent: number | null;
  description: string;
  /** One on each line. */
  highlights: string;
  /** One on each line, as "Fabric: Cotton". */
  details: string;
  /** Separated by commas. Empty when the product has no sizes. */
  sizes: string;
  colors: ColorDraft[];
  /** Stock for options that are new. */
  startingStock: number;
  isCashOnDeliveryAllowed: boolean;
}
