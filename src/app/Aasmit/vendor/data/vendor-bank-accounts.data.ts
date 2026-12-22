import { BankAccount } from '@shared/models/bank-account.model';

/** Made-up test account, not a real one. */
export const SAMPLE_VENDOR_BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'sample-vendor',
    holderName: 'Shree Textiles (sample)',
    accountNumber: '000000000003',
    ifsc: 'TEST0000003',
    isVerified: true,
  },
];
