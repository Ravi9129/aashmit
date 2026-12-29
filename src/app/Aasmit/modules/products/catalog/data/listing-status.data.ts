import { StatusLabel } from '@shared/models/badge.model';
import { ListingStatus } from '../models/listed-product.model';

export const LISTING_STATUS_LABELS: Record<ListingStatus, StatusLabel> = {
  'in-review': { label: 'In review', tone: 'waiting' },
  live: { label: 'Live', tone: 'good' },
  rejected: { label: 'Not approved', tone: 'bad' },
  hidden: { label: 'Hidden', tone: 'neutral' },
};
