/** What a vendor asks for a product of our own store. */
export interface VendorPrice {
  /** Vendor and product, so there is one price for each. */
  id: string;
  vendorId: string;
  productId: string;
  /** Rupees for one piece. */
  unitCost: number;
  minimumPieces: number;
  /** Days until the vendor can send it. */
  readyInDays: number;
  changedOn: string;
}

export type VendorPriceDetails = Pick<
  VendorPrice,
  'productId' | 'unitCost' | 'minimumPieces' | 'readyInDays'
>;
