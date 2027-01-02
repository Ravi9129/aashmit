import { TeamProduct } from '../models/team-product.model';

/** A product as its seller sees it. */
export const sampleTeamProduct = (changes: Partial<TeamProduct> = {}): TeamProduct => ({
  productId: 3,
  slug: 'silver-ring',
  sellerId: 2,
  storeName: 'Meera Crafts',
  name: 'Silver Ring',
  departmentSlug: 'jewellery',
  categoryId: 4,
  categorySlug: 'rings',
  brandId: 6,
  brandName: 'Meera',
  price: 500,
  compareAtPrice: null,
  hsnCode: '7117',
  gstPercent: 3,
  description: 'A plain ring.',
  highlights: ['Light'],
  details: [{ label: 'Metal', value: 'Brass' }],
  badge: null,
  isCashOnDeliveryAllowed: true,
  colors: [
    {
      name: 'Silver',
      artwork: { kind: 'ring', color: '#cccccc', trim: '#ffffff', backdrop: '#eeeeee' },
      imageUrls: ['https://photos.test/1.jpg'],
      spinImageUrls: [],
      variants: [
        { productVariantId: 31, size: 'S', stock: 2 },
        { productVariantId: 32, size: 'M', stock: 40 },
      ],
    },
  ],
  status: 'live',
  statusReason: '',
  deal: null,
  promotionStatus: null,
  createdAt: '2026-12-20T10:00:00Z',
  ...changes,
});
