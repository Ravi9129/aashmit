import { ProductArtwork } from '@shared/models/product.model';
import { OnlinePayment, OrderStatusId, PaymentMethodId, PostalAddress } from './order.model';
import { ReturnRequest, ReturnStatusId } from './return-request.model';

/** Money of an order or a checkout, as the API counts it. */
export interface AmountsAnswer {
  subtotal: number;
  offerDiscount: number;
  couponDiscount: number;
  pointsDiscount: number;
  onlineDiscount: number;
  shipping: number;
  giftFee: number;
  cashFee: number;
  walletUsed: number;
  /** Left to pay in cash or online, after the wallet. */
  total: number;
}

export interface OrderLineAnswer {
  orderLineId: number;
  productVariantId: number;
  productSlug: string;
  name: string;
  color: string;
  size: string | null;
  imageUrl: string | null;
  artwork: ProductArtwork;
  price: number;
  quantity: number;
  discount: number;
}

export interface ReturnAnswer {
  returnRequestId: number;
  reason: string;
  note: string;
  resolution: ReturnRequest['resolution'];
  refundAmount: number;
  status: ReturnStatusId;
  statusReason: string;
  requestedAt: string;
  changedAt: string;
  lines: {
    returnLineId: number;
    orderLineId: number;
    name: string;
    color: string;
    size: string | null;
    quantity: number;
    newProductVariantId: number | null;
    newOption: string | null;
  }[];
}

/** One order as the API sends it. */
export interface OrderAnswer {
  orderNumber: string;
  checkoutId: number;
  store: { slug: string; storeName: string };
  status: OrderStatusId;
  address: PostalAddress;
  lines: OrderLineAnswer[];
  amounts: AmountsAnswer;
  couponCode: string | null;
  isGift: boolean;
  giftMessage: string;
  deliveryNote: string;
  paymentMethod: PaymentMethodId;
  onlinePayment: { kind: OnlinePayment['kind']; reference: string } | null;
  collectedAs: 'cash' | 'upi' | null;
  courierName: string | null;
  trackingNumber: string | null;
  expectedOn: string;
  deliveryTime: string;
  placedAt: string;
  events: { status: OrderStatusId; note: string; createdAt: string }[];
  deliveryTries: { reason: string; createdAt: string }[];
  return: ReturnAnswer | null;
  canCancel: boolean;
}

/** An order with what only its shopper may see and do. */
export interface CustomerOrderAnswer {
  order: OrderAnswer;
  deliveryCode: string | null;
  canChangeDelivery: boolean;
  returnableUntil: string | null;
  canReturn: boolean;
}

/** An order for the seller, the delivery team or the master team. */
export interface TeamOrderAnswer {
  order: OrderAnswer;
  nextStatus: OrderStatusId | null;
  toCollect: number;
  packBy: string;
  pickupAddress: string;
  isLate: boolean;
}

export interface TeamReturnAnswer {
  return: ReturnAnswer;
  orderNumber: string;
  store: { slug: string; storeName: string };
  address: PostalAddress;
  nextStatuses: ReturnStatusId[];
}
