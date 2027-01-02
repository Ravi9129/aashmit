import { StoreCoupon, StoreOffers } from '../models/store-offers.model';

const coupon: StoreCoupon = {
  code: 'AASMIT10',
  kind: 'percent',
  value: 10,
  minimumOrder: 5000,
  maximumDiscount: 500,
  departmentSlug: null,
  departmentLabel: null,
  sellerId: null,
  storeName: null,
  isOncePerCustomer: false,
  expiresOn: null,
};

/** A coupon for everything, one for jewellery, and two steps of "buy more, save more". */
export const SAMPLE_OFFERS: StoreOffers = {
  coupons: [
    coupon,
    {
      ...coupon,
      code: 'SHINE150',
      kind: 'amount',
      value: 150,
      minimumOrder: 0,
      departmentSlug: 'jewellery',
      departmentLabel: 'Jewellery',
    },
  ],
  quantityOffers: [
    { pieces: 3, percent: 5 },
    { pieces: 5, percent: 10 },
  ],
};
