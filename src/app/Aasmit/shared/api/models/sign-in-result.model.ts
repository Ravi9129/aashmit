import { UserRole } from '@users/core/models/session.model';

export interface ApiAccount {
  accountId: number;
  role: UserRole;
  fullName: string;
  email: string;
  /** Only for the master team. */
  isOwner: boolean;
  /** Parts of the master area this person may open. */
  sections: string[];
}

/** What the API answers after signing in, and after renewing a sign-in. */
export interface SignInResult {
  accessToken: string;
  /** ISO date and time. */
  accessTokenExpiresAt: string;
  refreshToken: string;
  account: ApiAccount;
}
