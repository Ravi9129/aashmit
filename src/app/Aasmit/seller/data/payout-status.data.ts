import { StatusLabel } from '@shared/models/badge.model';
import { EarningState, PayoutStatus } from '../models/payout.model';

export const PAYOUT_STATUS_LABELS: Record<PayoutStatus, StatusLabel> = {
  requested: { label: 'Asked for', tone: 'waiting' },
  paid: { label: 'Paid', tone: 'good' },
  rejected: { label: 'Not paid', tone: 'bad' },
};

export const EARNING_STATE_LABELS: Record<EarningState, StatusLabel> = {
  'on-hold': { label: 'On hold', tone: 'waiting' },
  ready: { label: 'Ready', tone: 'good' },
  requested: { label: 'Asked for', tone: 'waiting' },
  paid: { label: 'Paid', tone: 'neutral' },
};
