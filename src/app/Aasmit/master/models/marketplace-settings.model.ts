/** Every rule the master team controls. */
export interface MarketplaceSettings {
  /** Off: only our own store sells. On: approved sellers sell too. */
  sellersAllowed: boolean;
  /** Off: only our own brand is shown, whoever sells it. */
  otherBrandsAllowed: boolean;
  productApprovalRequired: boolean;
  brandApprovalRequired: boolean;
  cashOnDelivery: boolean;
  /** Razorpay, or test payments until its keys are set on the server. */
  onlinePayment: boolean;
  /** Percent off the products when the shopper pays before delivery. 0 switches it off. */
  onlineDiscountPercent: number;
  /** Smallest order for cash on delivery. */
  cashOnDeliveryMinimum: number;
  /** Extra charge for cash on delivery. */
  cashOnDeliveryFee: number;
  /** 0 means no limit. */
  cashOnDeliveryLimit: number;
  shippingFee: number;
  freeShippingAbove: number;
  /** Gift packing can be chosen at checkout. */
  giftWrap: boolean;
  giftWrapFee: number;
  /** New orders earn points. */
  rewardPoints: boolean;
  /** Part of the paid price that comes back as points. */
  rewardPercent: number;
  /** What a shopper and an invited friend each get. 0 switches invites off. */
  referralAmount: number;
  /** Message above the navbar. Empty shows the free shipping amount. */
  announcement: string;
  returnWindowDays: number;
  /** Days after delivery before a seller can be paid. */
  payoutHoldDays: number;
  /** Fixed fee a seller pays for each order, besides commission. */
  sellerOrderFee: number;
  /** Days to pay the bill of a vendor. */
  vendorPaymentDays: number;
  defaultCommissionPercent: number;
}

/** The part shoppers read about in the FAQ and terms. */
export type StorePolicy = Pick<MarketplaceSettings, 'freeShippingAbove' | 'returnWindowDays'>;

/** What the API tells sellers and vendors. */
export type PartnerTerms = Pick<
  MarketplaceSettings,
  | 'sellersAllowed'
  | 'otherBrandsAllowed'
  | 'defaultCommissionPercent'
  | 'sellerOrderFee'
  | 'payoutHoldDays'
  | 'vendorPaymentDays'
>;

/** What the API tells shoppers. */
export type StoreSettings = Omit<
  MarketplaceSettings,
  'productApprovalRequired' | 'brandApprovalRequired' | keyof PartnerTerms
>;

/** What the master team changes on the control page. Commission has its own page. */
export type MasterSettings = Omit<MarketplaceSettings, 'defaultCommissionPercent'>;
