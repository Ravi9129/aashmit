import { OnlinePayment, Order } from '../models/order.model';

export const ONLINE_KIND_LABELS: Record<OnlinePayment['kind'], string> = {
  upi: 'UPI',
  card: 'card',
  'net-banking': 'net banking',
  'payment-app': 'payment app',
  wallet: 'wallet',
  other: 'another way',
};

/** How an order was paid, in words. */
export function paymentText(order: Order): string {
  if (order.onlinePayment?.kind === 'wallet') return 'Paid from the wallet';
  if (order.onlinePayment) {
    return `Paid online by ${ONLINE_KIND_LABELS[order.onlinePayment.kind]}`;
  }
  if (order.status === 'cancelled') return 'Cash on delivery, not paid';
  if (order.status !== 'delivered') return 'Cash on delivery';
  return order.collectedAs === 'upi' ? 'Paid on delivery by UPI' : 'Paid on delivery in cash';
}
