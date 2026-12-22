import { UserRole } from '../models/session.model';

/** Where each role starts after signing in. */
export const ROLE_HOME: Record<UserRole, string> = {
  customer: '/dashboard',
  seller: '/seller',
  vendor: '/vendor',
  logistic: '/logistic',
  master: '/master',
};
