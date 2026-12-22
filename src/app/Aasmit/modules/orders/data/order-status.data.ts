import { StatusLabel } from '@shared/models/badge.model';
import { OrderStatusId } from '../models/order.model';
import { ReturnStatusId } from '../models/return-request.model';

/** Words and colours for each status, used in every area. */
export const ORDER_STATUS_LABELS: Record<OrderStatusId, StatusLabel> = {
  placed: { label: 'Placed', tone: 'waiting' },
  confirmed: { label: 'Confirmed', tone: 'waiting' },
  packed: { label: 'Packed', tone: 'waiting' },
  shipped: { label: 'Shipped', tone: 'neutral' },
  'out-for-delivery': { label: 'Out for delivery', tone: 'neutral' },
  delivered: { label: 'Delivered', tone: 'good' },
  cancelled: { label: 'Cancelled', tone: 'bad' },
};

export const RETURN_STATUS_LABELS: Record<ReturnStatusId, StatusLabel> = {
  requested: { label: 'Requested', tone: 'waiting' },
  approved: { label: 'Approved, waiting for pickup', tone: 'neutral' },
  rejected: { label: 'Not accepted', tone: 'bad' },
  'picked-up': { label: 'Picked up', tone: 'neutral' },
  completed: { label: 'Completed', tone: 'good' },
};
