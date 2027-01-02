import { DeliveryTimeId } from '@modules/delivery/models/delivery-choice.model';
import { ProductArtwork } from '@shared/models/product.model';

export type OrderStatusId =
  'placed' | 'confirmed' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';

/** The path of a normal order. */
export const ORDER_STEPS: readonly OrderStatusId[] = [
  'placed',
  'confirmed',
  'packed',
  'shipped',
  'out-for-delivery',
  'delivered',
];

export interface PostalAddress {
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pinCode: string;
}

export type PaymentMethodId = 'cash-on-delivery' | 'online';

export interface OnlinePayment {
  /** `wallet` is the wallet of our store, `payment-app` one of another company. */
  kind: 'upi' | 'card' | 'net-banking' | 'payment-app' | 'wallet';
  reference: string;
  /** No real money was taken. */
  isTest?: boolean;
  paidOn: string;
}

export interface OrderLine {
  productId: string;
  variantId: string;
  name: string;
  color: string;
  size?: string;
  artwork: ProductArtwork;
  imageUrl?: string;
  /** Price of one when it was ordered. */
  price: number;
  quantity: number;
  /** This line's share of the quantity offer, the coupon, the reward points and the online discount. */
  discount: number;
  /** The part of the discount that a coupon of the seller gave. */
  sellerDiscount?: number;
  /** Rate when it was ordered, so later changes do not touch old orders. */
  commissionPercent: number;
}

export interface OrderEvent {
  status: OrderStatusId;
  /** ISO date and time. */
  on: string;
  note?: string;
}

/** After this many failed tries the parcel goes back to the seller. */
export const MAX_DELIVERY_TRIES = 3;

export interface FailedDelivery {
  /** ISO date and time. */
  on: string;
  reason: string;
}

/** One seller's part of a checkout. A bag with two sellers makes two orders. */
export interface Order {
  id: string;
  checkoutId: string;
  customerId: string;
  sellerId: string;
  address: PostalAddress;
  lines: OrderLine[];
  shipping: number;
  couponCode?: string;
  /** Saved with "Buy more, save more". */
  offerDiscount?: number;
  /** Saved by paying before delivery. */
  onlineDiscount?: number;
  /** Reward points paid with this order. */
  pointsUsed?: number;
  /** Paid from the wallet of the shopper. */
  walletUsed?: number;
  /** Points percent when it was ordered, so later changes do not touch old orders. */
  rewardPercent?: number;
  /** Set when it is packed as a gift. The fee is once for each checkout. */
  gift?: { message: string; fee: number };
  /** A few words for the courier. */
  deliveryNote?: string;
  /** The shopper tells it to the courier, so the parcel cannot go to the wrong person. */
  deliveryCode?: string;
  /** ISO date the shopper was promised. */
  expectedBy?: string;
  /** Time of the day the shopper asked for. */
  deliveryTime?: DeliveryTimeId;
  /** Charge for cash on delivery, once for each checkout. */
  cashFee?: number;
  /** Fixed fee the seller pays, as it was when the order was placed. */
  sellerFee?: number;
  paymentMethod: PaymentMethodId;
  /** Set when the order was paid online. */
  onlinePayment?: OnlinePayment;
  /** How the shopper paid at the door. */
  collectedAs?: 'cash' | 'upi';
  status: OrderStatusId;
  /** Oldest first. */
  events: OrderEvent[];
  /** Oldest first. */
  failedDeliveries?: FailedDelivery[];
  shipment?: { courierName: string; trackingNumber: string };
}

export interface OrderTotals {
  subtotal: number;
  /** Coupon only. */
  discount: number;
  /** Saved with "Buy more, save more". */
  offerDiscount: number;
  /** Saved by paying before delivery. */
  onlineDiscount: number;
  pointsDiscount: number;
  shipping: number;
  giftFee: number;
  cashFee: number;
  walletUsed: number;
  /** Left to pay in cash or online, after the wallet. */
  total: number;
  /** The whole order, however it is paid. */
  value: number;
}
