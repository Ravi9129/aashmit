import { inject, Injectable } from '@angular/core';
import { BankAccount, BankDetails } from '@shared/models/bank-account.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { SAMPLE_VENDOR_BANK_ACCOUNTS } from '../data/vendor-bank-accounts.data';

/** Bank account of each vendor. */
@Injectable({ providedIn: 'root' })
export class VendorBankService {
  private readonly records = inject(LocalCollectionService).open<BankAccount>(
    'vendor-bank-accounts',
    SAMPLE_VENDOR_BANK_ACCOUNTS,
  );

  accountOf(vendorId: string): BankAccount | undefined {
    return this.records.find(vendorId);
  }

  /** A changed account must be checked again. */
  save(vendorId: string, details: BankDetails): void {
    this.records.save({ ...details, id: vendorId, isVerified: false });
  }

  verify(vendorId: string): void {
    this.records.update(vendorId, { isVerified: true });
  }
}
