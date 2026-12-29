import { NoticeAudience } from '../models/team-notice.model';

export const NOTICE_AUDIENCES: { value: NoticeAudience; label: string }[] = [
  { value: 'everyone', label: 'Everyone' },
  { value: 'seller', label: 'Sellers' },
  { value: 'vendor', label: 'Vendors' },
  { value: 'logistic', label: 'Delivery team' },
];
