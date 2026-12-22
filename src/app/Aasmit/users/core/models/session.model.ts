export type UserRole = 'customer' | 'seller' | 'vendor' | 'logistic' | 'master';

export interface Session {
  role: UserRole;
  name: string;
  /** Customer, seller or vendor id, depending on the role. */
  accountId: string;
}
