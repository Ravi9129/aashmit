/** Where a seller or vendor is paid. */
export interface BankDetails {
  holderName: string;
  accountNumber: string;
  ifsc: string;
}

export interface BankAccount extends BankDetails {
  /** Same as the seller or vendor id. */
  id: string;
  /** Set by the master team after checking the account. */
  isVerified: boolean;
}
