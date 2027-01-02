/** How complete one product page is. */
export interface ListingCheck {
  productId: number;
  name: string;
  /** 0 to 100. */
  score: number;
  /** What helps most comes first. */
  advice: string[];
}

export interface ListingQuality {
  average: number;
  /** The weakest first. */
  products: ListingCheck[];
}
