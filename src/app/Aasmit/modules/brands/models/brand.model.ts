export interface Brand {
  brandId: number;
  /** Used in the address: /brands/aasmit. */
  slug: string;
  name: string;
  description: string;
  isOwnBrand: boolean;
  /** A suspended brand and its products are hidden from shoppers. */
  isActive: boolean;
}

export type BrandRequestStatus = 'in-review' | 'approved' | 'rejected';

/** How a seller is connected with a brand. */
export interface BrandRelationship {
  brandRelationshipId: number;
  label: string;
}

/** A seller asking to sell one brand. */
export interface BrandRequest {
  brandRequestId: number;
  sellerId: number;
  storeName: string;
  brandName: string;
  relationship: string;
  /** Trademark, letter or invoice number that the master team can check. */
  proof: string;
  status: BrandRequestStatus;
  statusReason: string;
  requestedAt: string;
}

export interface BrandRequestDetails {
  brandName: string;
  brandRelationshipId: number;
  proof: string;
}
