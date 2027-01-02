import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { SessionService } from '@users/core/services/session.service';
import { CustomerOrder } from '../models/customer-order.model';
import { CustomerOrderAnswer } from '../models/order-answer.model';
import { ReturnRequest } from '../models/return-request.model';
import { toCustomerOrder } from '../utils/to-order';

const PATH = '/customer/orders';

export interface ReturnDetails {
  returnReasonId: number;
  resolution: ReturnRequest['resolution'];
  note: string;
  lines: { orderLineId: number; quantity: number; newProductVariantId?: number }[];
}

/** The orders of the signed-in shopper. */
@Injectable({ providedIn: 'root' })
export class CustomerOrderService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  /** Newest first. */
  list(query: () => ApiQuery): ApiData<Page<CustomerOrder>> {
    return this.api.load<Page<CustomerOrderAnswer>, Page<CustomerOrder>>(
      () => (this.customerId() ? { path: PATH, query: query() } : undefined),
      { items: [], total: 0 },
      ({ items, total }) => ({ items: items.map(toCustomerOrder), total }),
    );
  }

  order(orderNumber: () => string): ApiData<CustomerOrder | null> {
    return this.api.load<CustomerOrderAnswer, CustomerOrder | null>(
      () => (this.customerId() ? this.pathOf(orderNumber()) : undefined),
      null,
      toCustomerOrder,
    );
  }

  cancel(orderNumber: string, reason: string): Promise<CustomerOrder> {
    return this.change('post', `${this.pathOf(orderNumber)}/cancel`, { reason });
  }

  /** Without an address the old one stays. */
  changeDelivery(
    orderNumber: string,
    customerAddressId: number | null,
    deliveryNote: string,
  ): Promise<CustomerOrder> {
    const body = { customerAddressId, deliveryNote };
    return this.change('put', `${this.pathOf(orderNumber)}/delivery`, body);
  }

  requestReturn(orderNumber: string, details: ReturnDetails): Promise<CustomerOrder> {
    return this.change('post', `${this.pathOf(orderNumber)}/return`, details);
  }

  /** Puts the products in the bag again. Answers the names of those that cannot be bought now. */
  async buyAgain(orderNumber: string): Promise<string[]> {
    const path = `${this.pathOf(orderNumber)}/buy-again`;
    const { missingNames } = await this.api.send(this.api.post<{ missingNames: string[] }>(path));
    return missingNames;
  }

  private async change(method: 'post' | 'put', path: string, body: object): Promise<CustomerOrder> {
    return toCustomerOrder(await this.api.send(this.api[method]<CustomerOrderAnswer>(path, body)));
  }

  private pathOf(orderNumber: string): string {
    return `${PATH}/${encodeURIComponent(orderNumber)}`;
  }
}
