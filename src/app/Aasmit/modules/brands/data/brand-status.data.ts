import { StatusLabel } from '@shared/models/badge.model';
import { BrandRequestStatus } from '../models/brand.model';

export const BRAND_STATUS_LABELS: Record<BrandRequestStatus, StatusLabel> = {
  'in-review': { label: 'In review', tone: 'waiting' },
  approved: { label: 'Approved', tone: 'good' },
  rejected: { label: 'Not approved', tone: 'bad' },
};
