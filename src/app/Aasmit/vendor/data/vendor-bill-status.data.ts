import { StatusLabel } from '@shared/models/badge.model';
import { VendorBillStatus } from '../models/vendor-bill.model';

export const VENDOR_BILL_STATUS_LABELS: Record<VendorBillStatus, StatusLabel> = {
  sent: { label: 'Waiting for check', tone: 'waiting' },
  approved: { label: 'Approved, to be paid', tone: 'neutral' },
  rejected: { label: 'Not accepted', tone: 'bad' },
  paid: { label: 'Paid', tone: 'good' },
};
