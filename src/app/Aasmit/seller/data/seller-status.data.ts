import { StatusLabel } from '@shared/models/badge.model';
import { SellerStatus } from '../models/seller-account.model';

export const SELLER_STATUS_LABELS: Record<SellerStatus, StatusLabel> = {
  'in-review': { label: 'In review', tone: 'waiting' },
  approved: { label: 'Approved', tone: 'good' },
  rejected: { label: 'Not approved', tone: 'bad' },
  suspended: { label: 'Stopped', tone: 'bad' },
};
