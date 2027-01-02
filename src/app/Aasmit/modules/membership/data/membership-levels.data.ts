import { MembershipLevel } from '../models/membership-level.model';

/** First levels. The master team changes them in /master/membership. */
export const MEMBERSHIP_LEVELS: MembershipLevel[] = [
  { id: 'member', name: 'Member', from: 0, extraPercent: 0 },
  { id: 'silver', name: 'Silver', from: 5000, extraPercent: 1 },
  { id: 'gold', name: 'Gold', from: 15000, extraPercent: 2 },
];
