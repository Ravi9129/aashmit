import { MarketplaceSettings } from '../models/marketplace-settings.model';

/** Starting rules: only the Aasmit store and brand. Confirm the amounts before going live. */
export const DEFAULT_MARKETPLACE_SETTINGS: MarketplaceSettings = {
  id: 'settings',
  sellersAllowed: false,
  otherBrandsAllowed: false,
  productApprovalRequired: true,
  brandApprovalRequired: true,
  cashOnDelivery: true,
  onlinePayment: true,
  cashOnDeliveryMinimum: 0,
  cashOnDeliveryFee: 0,
  cashOnDeliveryLimit: 0,
  shippingFee: 79,
  freeShippingAbove: 999,
  giftWrap: true,
  giftWrapFee: 49,
  rewardPoints: true,
  rewardPercent: 2,
  referralAmount: 100,
  announcement: '',
  returnWindowDays: 7,
  payoutHoldDays: 7,
  sellerOrderFee: 0,
  vendorPaymentDays: 30,
  defaultCommissionPercent: 10,
  categoryCommissions: {},
};
