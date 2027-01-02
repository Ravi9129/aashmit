export interface VendorPriceDetails {
  productId: number;
  /** Rupees for one piece. */
  unitCost: number;
  minimumPieces: number;
  /** Days until the vendor can send it. */
  readyInDays: number;
}

/** What a vendor asks for a product of our own store. */
export interface VendorPrice extends VendorPriceDetails {
  vendorId: number;
  vendorName: string;
  productName: string;
  changedAt: string;
}

/** A product of our own store that a vendor can offer a price for. */
export interface VendorProduct {
  productId: number;
  name: string;
}
