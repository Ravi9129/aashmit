interface BagItemAnswer {
  variant: { productVariantId: number; slug: string };
  quantity: number;
}

/** The bag of a signed-in shopper, as the API sends it. */
export interface BagAnswer {
  items: BagItemAnswer[];
  savedItems: BagItemAnswer[];
}
