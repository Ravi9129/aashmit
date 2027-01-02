import { DEFAULT_MARKETPLACE_SETTINGS } from '../data/marketplace-settings.data';
import { MarketplaceSettings } from '../models/marketplace-settings.model';

/** Rules for tests: free delivery from ₹999, otherwise ₹79, and 7 days to return. */
export const SAMPLE_SETTINGS: MarketplaceSettings = {
  ...DEFAULT_MARKETPLACE_SETTINGS,
  cashOnDelivery: true,
  freeShippingAbove: 999,
  shippingFee: 79,
  returnWindowDays: 7,
};
