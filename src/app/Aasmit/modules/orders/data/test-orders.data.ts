import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { OrderStatusId } from '../models/order.model';

export interface TestOrder {
  id: string;
  sellerId: string;
  productId: string;
  status: OrderStatusId;
  /** Days since the last step. */
  daysAgo: number;
  isOnline: boolean;
  isReturned?: boolean;
}

/** One order for each payment case. Remove before going live. */
export const TEST_ORDERS: TestOrder[] = [
  {
    // The seller confirms and packs it.
    id: 'TEST-NEW',
    sellerId: OWN_SELLER_ID,
    productId: 'heavyweight-tee',
    status: 'placed',
    daysAgo: 0,
    isOnline: false,
  },
  {
    // The delivery team collects the money.
    id: 'TEST-ON-THE-WAY',
    sellerId: OWN_SELLER_ID,
    productId: 'zip-travel-hoodie',
    status: 'out-for-delivery',
    daysAgo: 0,
    isOnline: false,
  },
  {
    // The courier deposits the cash, then the seller can ask for payment.
    id: 'TEST-CASH-DELIVERED',
    sellerId: 'meera-crafts',
    productId: 'meera-emerald-drops',
    status: 'delivered',
    daysAgo: 12,
    isOnline: false,
  },
  {
    // Ready for a seller payout.
    id: 'TEST-ONLINE-DELIVERED',
    sellerId: 'meera-crafts',
    productId: 'meera-emerald-drops',
    status: 'delivered',
    daysAgo: 10,
    isOnline: true,
  },
  {
    // The refund goes back the way it was paid.
    id: 'TEST-CANCELLED',
    sellerId: OWN_SELLER_ID,
    productId: 'washed-oxford-shirt',
    status: 'cancelled',
    daysAgo: 1,
    isOnline: true,
  },
  {
    // The refund needs the UPI ID of the shopper.
    id: 'TEST-RETURNED',
    sellerId: OWN_SELLER_ID,
    productId: 'blue-stone-ring',
    status: 'delivered',
    daysAgo: 2,
    isOnline: false,
    isReturned: true,
  },
];
