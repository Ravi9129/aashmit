export interface Brand {
  /** Also used in the address: /brands/aasmit. */
  id: string;
  name: string;
  description: string;
  /** A suspended brand and its products are hidden from shoppers. */
  isActive: boolean;
}

export type BrandRequestStatus = 'in-review' | 'approved' | 'rejected';

export const BRAND_RELATIONSHIPS = [
  { value: 'owner', label: 'I own this brand' },
  { value: 'authorised', label: 'I am an authorised seller' },
  { value: 'reseller', label: 'I buy and resell it' },
] as const;

export type BrandRelationship = (typeof BRAND_RELATIONSHIPS)[number]['value'];

/** A seller asking to sell one brand. */
export interface BrandRequest {
  id: string;
  sellerId: string;
  brandId: string;
  brandName: string;
  relationship: BrandRelationship;
  /** Trademark, letter or invoice number that the master team can check. */
  proof: string;
  status: BrandRequestStatus;
  statusReason?: string;
  requestedOn: string;
}
