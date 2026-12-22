import { inject, Injectable } from '@angular/core';
import { BankAccount, BankDetails } from '@shared/models/bank-account.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { SAMPLE_SELLER_BANK_ACCOUNTS } from '../data/seller-bank-accounts.data';

/** Bank account of each seller. */
@Injectable({ providedIn: 'root' })
export class SellerBankService {
  private readonly records = inject(LocalCollectionService).open<BankAccount>(
    'seller-bank-accounts',
    SAMPLE_SELLER_BANK_ACCOUNTS,
  );

  accountOf(sellerId: string): BankAccount | undefined {
    return this.records.find(sellerId);
  }

  /** A changed account must be checked again. */
  save(sellerId: string, details: BankDetails): void {
    this.records.save({ ...details, id: sellerId, isVerified: false });
  }

  verify(sellerId: string): void {
    this.records.update(sellerId, { isVerified: true });
  }
}
