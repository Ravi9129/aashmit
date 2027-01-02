import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import { PurchaseOrder } from '../models/purchase-order.model';
import { VendorBankAccount, VendorBill, VendorBillDetails } from '../models/vendor-bill.model';

/** Bills of vendors. The bank transfer itself happens outside the store. */
@Injectable({ providedIn: 'root' })
export class VendorBillService {
  private readonly api = inject(ApiClient);

  bills(area: '/vendor/bills' | '/master/vendor-bills'): ApiData<Page<VendorBill>> {
    return this.api.loadAll<VendorBill>(() => ({ path: area }));
  }

  /** Received orders without a bill. */
  billable(): ApiData<PurchaseOrder[]> {
    return this.api.load<PurchaseOrder[]>(() => '/vendor/bills/billable', []);
  }

  async send(details: VendorBillDetails): Promise<void> {
    await this.api.send(this.api.post('/vendor/bills', details));
  }

  async approve(vendorBillId: number): Promise<void> {
    await this.api.send(this.api.post(`/master/vendor-bills/${vendorBillId}/approve`));
  }

  async reject(vendorBillId: number, reason: string): Promise<void> {
    await this.api.send(this.api.post(`/master/vendor-bills/${vendorBillId}/reject`, { reason }));
  }

  async markPaid(vendorBillId: number, reference: string): Promise<void> {
    await this.api.send(
      this.api.post(`/master/vendor-bills/${vendorBillId}/mark-paid`, { reference }),
    );
  }

  bankAccounts(): ApiData<VendorBankAccount[]> {
    return this.api.load<VendorBankAccount[]>(() => '/master/vendor-bills/bank-accounts', []);
  }

  async verifyBankAccount({ vendorId, changedAt }: VendorBankAccount): Promise<void> {
    await this.api.send(
      this.api.post(`/master/vendor-bills/bank-accounts/${vendorId}/verify`, { changedAt }),
    );
  }
}
