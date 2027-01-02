import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import {
  OwnProduct,
  PurchaseOrder,
  PurchaseOrderDetails,
  PurchaseOrderStatus,
  StockReceipt,
} from '../models/purchase-order.model';

export type PurchaseArea = '/vendor' | '/master';

/** Stock that Aasmit orders from vendors. */
@Injectable({ providedIn: 'root' })
export class PurchaseOrderService {
  private readonly api = inject(ApiClient);

  orders(area: PurchaseArea, status?: PurchaseOrderStatus): ApiData<Page<PurchaseOrder>> {
    return this.api.loadAll<PurchaseOrder>(() => ({
      path: `${area}/purchase-orders`,
      query: { status },
    }));
  }

  /** Products of our own store. */
  products(): ApiData<OwnProduct[]> {
    return this.api.load<OwnProduct[]>(() => '/master/purchase-orders/products', []);
  }

  async create(details: PurchaseOrderDetails): Promise<void> {
    await this.api.send(this.api.post('/master/purchase-orders', details));
  }

  async move(
    area: PurchaseArea,
    purchaseOrderId: number,
    status: PurchaseOrderStatus,
    reason = '',
  ): Promise<void> {
    await this.api.send(
      this.api.post(`${area}/purchase-orders/${purchaseOrderId}/next-step`, { status, reason }),
    );
  }

  /** Good pieces go into the stock. */
  async receive(purchaseOrderId: number, receipt: StockReceipt): Promise<void> {
    await this.api.send(
      this.api.post(`/master/purchase-orders/${purchaseOrderId}/receive`, receipt),
    );
  }
}
