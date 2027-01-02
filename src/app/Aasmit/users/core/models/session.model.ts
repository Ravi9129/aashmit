export type UserRole = 'customer' | 'seller' | 'vendor' | 'logistic' | 'master';

/** Who is signed in. */
export interface Session {
  role: UserRole;
  name: string;
  email: string;
  /** Number of the sign-in. It is not the number of the seller or vendor. */
  accountId: string;
  /** Only for the master team: the owner opens everything, staff only these sections. */
  isOwner: boolean;
  sections: readonly string[];
}

/** Just enough to say who wrote something. */
export type Person = Pick<Session, 'role' | 'name' | 'accountId'>;
