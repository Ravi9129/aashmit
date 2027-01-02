import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { CashAmounts, CashDeposit, CourierCash } from '../models/cash-deposit.model';

export type CashArea = '/logistic' | '/master';

const NO_CASH: CashAmounts = {
  toCollect: 0,
  withCouriers: 0,
  sent: 0,
  received: 0,
  couriers: [],
};

/** Follows cash on delivery from the shopper to the courier to Aasmit. */
@Injectable({ providedIn: 'root' })
export class CashDepositService {
  private readonly api = inject(ApiClient);

  amounts(area: CashArea): ApiData<CashAmounts> {
    return this.api.load<CashAmounts>(() => `${area}/cash-deposits/amounts`, NO_CASH);
  }

  /** Newest first. */
  deposits(area: CashArea): ApiData<Page<CashDeposit>> {
    return this.api.loadAll<CashDeposit>(() => ({ path: `${area}/cash-deposits` }));
  }

  /** Fails when the amount changed meanwhile, so the slip always fits the orders. */
  async send({ courierId, amount }: CourierCash, reference: string): Promise<void> {
    await this.api.send(
      this.api.post('/logistic/cash-deposits', { courierId, expectedAmount: amount, reference }),
    );
  }

  async confirm(cashDepositId: number): Promise<void> {
    await this.api.send(this.api.post(`/master/cash-deposits/${cashDepositId}/confirm`));
  }

  /** The orders go back to the courier, who can deposit again. */
  async reject(cashDepositId: number, reason: string): Promise<void> {
    await this.api.send(this.api.post(`/master/cash-deposits/${cashDepositId}/reject`, { reason }));
  }
}
