import { CreditReason } from '../models/wallet.model';

export const CREDIT_REASON_LABELS: Record<CreditReason, string> = {
  'gift-card': 'Gift card',
  invite: 'Invite',
  purchase: 'Used for an order',
  'purchase-unpaid': 'Back, the payment did not work',
  'order-cancelled': 'Order cancelled',
  'order-returned': 'Product returned',
  'order-kept': 'Earned with an order',
};
