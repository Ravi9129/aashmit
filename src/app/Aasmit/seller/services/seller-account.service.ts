import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import { ApiQuery } from '@shared/api/utils/api-params';
import { SellerAccount } from '../models/seller-account.model';
import { SellerStatus } from '../models/seller-company.model';

/** Sellers of the store, for the master team. */
@Injectable({ providedIn: 'root' })
export class SellerAccountService {
  private readonly api = inject(ApiClient);

  sellers(query: () => ApiQuery): ApiData<Page<SellerAccount>> {
    return this.api.load<Page<SellerAccount>>(() => ({ path: '/master/sellers', query: query() }), {
      items: [],
      total: 0,
    });
  }

  /** The seller gets an email. */
  async setStatus(sellerId: number, status: SellerStatus, reason = ''): Promise<void> {
    await this.api.send(this.api.put(`/master/sellers/${sellerId}/status`, { status, reason }));
  }

  async setCashOnDelivery(sellerId: number, isAllowed: boolean): Promise<void> {
    await this.api.send(
      this.api.put(`/master/sellers/${sellerId}/cash-on-delivery`, { isAllowed }),
    );
  }
}
