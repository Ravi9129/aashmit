import { StatusLabel } from '@shared/models/badge.model';
import { CashDepositStatus } from '../models/cash-deposit.model';

export const CASH_DEPOSIT_STATUS_LABELS: Record<CashDepositStatus, StatusLabel> = {
  sent: { label: 'Waiting for check', tone: 'waiting' },
  received: { label: 'Received', tone: 'good' },
  rejected: { label: 'Not received', tone: 'bad' },
};
