import { StatusLabel } from '@shared/models/badge.model';
import { RefundState } from '../models/refund.model';

export const REFUND_STATE_LABELS: Record<RefundState, StatusLabel> = {
  'needs-account': { label: 'UPI ID needed', tone: 'bad' },
  due: { label: 'Being processed', tone: 'waiting' },
  sending: { label: 'On its way', tone: 'waiting' },
  paid: { label: 'Refunded', tone: 'good' },
};
