import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { BankDetails, SavedBankAccount } from '@shared/models/bank-account.model';
import { VendorSummary } from '../models/vendor-bill.model';
import { Vendor, VendorDetails } from '../models/vendor.model';

/** Vendors for the master team, and the company of the signed-in vendor. */
@Injectable({ providedIn: 'root' })
export class VendorService {
  private readonly api = inject(ApiClient);

  vendors(): ApiData<Vendor[]> {
    return this.api.load<Vendor[]>(() => '/master/vendors', []);
  }

  /** A vendor with an email address can sign in. */
  async add(details: VendorDetails): Promise<void> {
    await this.api.send(this.api.post('/master/vendors', { ...details, isActive: true }));
  }

  async setActive(
    { vendorId, name, contactName, phone, email, address }: Vendor,
    isActive: boolean,
  ): Promise<void> {
    const details = { name, contactName, phone, email, address, isActive };
    await this.api.send(this.api.put(`/master/vendors/${vendorId}`, details));
  }

  company(): ApiData<Vendor | null> {
    return this.api.load<Vendor | null>(() => '/vendor/company', null);
  }

  async saveCompany(details: VendorDetails): Promise<void> {
    await this.api.send(this.api.put('/vendor/company', details));
  }

  summary(): ApiData<VendorSummary> {
    return this.api.load<VendorSummary>(() => '/vendor/summary', {
      toAnswer: 0,
      toSend: 0,
      late: 0,
      toBill: 0,
      waitingForCheck: 0,
      approved: 0,
      paid: 0,
      paymentDays: 0,
    });
  }

  bankAccount(): ApiData<SavedBankAccount | null> {
    return this.api.load<SavedBankAccount | null>(() => '/vendor/bank-account', null);
  }

  async saveBankAccount(details: BankDetails): Promise<void> {
    await this.api.send(this.api.put('/vendor/bank-account', details));
  }
}
