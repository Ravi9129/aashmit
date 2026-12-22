export interface OneTimeCode {
  code: string;
  /** Milliseconds, as from `Date.now()`. */
  expiresAt: number;
  resendAt: number;
  attemptsLeft: number;
}

export type CodeCheck = 'right' | 'wrong' | 'expired' | 'blocked';
