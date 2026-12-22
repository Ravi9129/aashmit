import { OWN_BRAND_ID, OWN_SELLER_ID } from '@shared/data/own-store.data';
import { Brand, BrandRequest } from '../models/brand.model';

/** Our own brand, plus a sample brand to try the marketplace with. */
export const BRANDS: Brand[] = [
  {
    id: OWN_BRAND_ID,
    name: 'Aasmit',
    description: 'Our own clothing and artificial jewellery.',
    isActive: true,
  },
  {
    id: 'meera',
    name: 'Meera (sample)',
    description: 'Sample brand from another seller.',
    isActive: true,
  },
];

export const BRAND_REQUESTS: BrandRequest[] = [
  {
    id: 'BR-OWN',
    sellerId: OWN_SELLER_ID,
    brandId: OWN_BRAND_ID,
    brandName: 'Aasmit',
    relationship: 'owner',
    proof: 'Own brand',
    status: 'approved',
    requestedOn: '2026-12-21',
  },
  {
    id: 'BR-SAMPLE-1',
    sellerId: 'meera-crafts',
    brandId: 'meera',
    brandName: 'Meera (sample)',
    relationship: 'owner',
    proof: 'Sample trademark number',
    status: 'approved',
    requestedOn: '2026-12-22',
  },
  {
    id: 'BR-SAMPLE-2',
    sellerId: 'meera-crafts',
    brandId: 'kundan-house-sample',
    brandName: 'Kundan House (sample)',
    relationship: 'authorised',
    proof: 'Sample authorisation letter',
    status: 'in-review',
    requestedOn: '2026-12-23',
  },
];
