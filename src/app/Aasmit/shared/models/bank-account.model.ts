/** Where a seller or vendor is paid. */
export interface BankDetails {
  holderName: string;
  accountNumber: string;
  ifsc: string;
}

/** The saved account, as its owner sees it. The full number is not sent back. */
export interface SavedBankAccount {
  holderName: string;
  numberEnding: string;
  ifsc: string;
  /** Set by the master team after checking the account. */
  isVerified: boolean;
}

/** The saved account, as the master team sees it. */
export interface TeamBankAccount {
  holderName: string;
  /** Null when the API cannot read it any more. The owner must fill it in again. */
  accountNumber: string | null;
  ifsc: string;
  isVerified: boolean;
  /** Sent back with a check, so that nobody approves a number that changed meanwhile. */
  changedAt: string;
}
