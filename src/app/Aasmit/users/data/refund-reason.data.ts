import { CustomerRefund } from '../models/customer-refund.model';

export const REFUND_REASON_LABELS: Record<CustomerRefund['reason'], string> = {
  'order-cancelled': 'Order cancelled',
  'product-returned': 'Product returned',
  'paid-too-late': 'Paid too late',
};
