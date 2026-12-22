import { BankAccount } from '@shared/models/bank-account.model';

/** Made-up test account, not a real one. */
export const SAMPLE_SELLER_BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'meera-crafts',
    holderName: 'Meera Crafts (sample)',
    accountNumber: '000000000001',
    ifsc: 'TEST0000001',
    isVerified: true,
  },
];
