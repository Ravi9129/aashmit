import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import { ApiQuery } from '@shared/api/utils/api-params';
import { CustomerDetail, CustomerValue } from '../models/customer.model';

/** Shoppers for the master team. */
@Injectable({ providedIn: 'root' })
export class CustomerCareService {
  private readonly api = inject(ApiClient);

  /** Shoppers who have ordered, the newest order first. */
  values(query: () => ApiQuery): ApiData<Page<CustomerValue>> {
    return this.api.load<Page<CustomerValue>>(
      () => ({ path: '/master/customer-values', query: query() }),
      { items: [], total: 0 },
    );
  }

  customer(customerId: () => string): ApiData<CustomerDetail | null> {
    return this.api.load<CustomerDetail | null>(
      () => `/master/customers/${encodeURIComponent(customerId())}`,
      null,
    );
  }

  addNote(customerId: string, text: string): Promise<CustomerDetail> {
    return this.api.send(
      this.api.post<CustomerDetail>(`/master/customers/${customerId}/notes`, { text }),
    );
  }

  async setCashOnDelivery(customerId: string, isAllowed: boolean): Promise<void> {
    await this.api.send(
      this.api.put(`/master/customers/${customerId}/cash-on-delivery`, { isAllowed }),
    );
  }
}
