import { MarketplaceSettings } from '../models/marketplace-settings.model';

/** Only until the API has answered, so nothing is promised. The real rules are in the database. */
export const DEFAULT_MARKETPLACE_SETTINGS: MarketplaceSettings = {
  sellersAllowed: false,
  otherBrandsAllowed: false,
  productApprovalRequired: false,
  brandApprovalRequired: false,
  cashOnDelivery: false,
  onlinePayment: false,
  onlineDiscountPercent: 0,
  cashOnDeliveryMinimum: 0,
  cashOnDeliveryFee: 0,
  cashOnDeliveryLimit: 0,
  shippingFee: 0,
  freeShippingAbove: 0,
  giftWrap: false,
  giftWrapFee: 0,
  rewardPoints: false,
  rewardPercent: 0,
  referralAmount: 0,
  announcement: '',
  returnWindowDays: 0,
  payoutHoldDays: 0,
  sellerOrderFee: 0,
  vendorPaymentDays: 0,
  defaultCommissionPercent: 0,
};
