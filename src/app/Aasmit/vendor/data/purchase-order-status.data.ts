import { StatusLabel } from '@shared/models/badge.model';
import { PurchaseOrderStatus } from '../models/purchase-order.model';

export const PURCHASE_ORDER_STATUS_LABELS: Record<PurchaseOrderStatus, StatusLabel> = {
  sent: { label: 'Waiting for vendor', tone: 'waiting' },
  accepted: { label: 'Accepted', tone: 'neutral' },
  declined: { label: 'Declined', tone: 'bad' },
  dispatched: { label: 'On the way', tone: 'neutral' },
  received: { label: 'Received', tone: 'good' },
};
