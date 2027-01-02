import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { CashDepositTable } from '@logistic/components/cash-deposit-table/cash-deposit-table';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { ConsolePage } from '@shared/components/console-page/console-page';

@Component({
  selector: 'app-cash-deposits-page',
  imports: [AmountRow, CashDepositTable, ConsolePage, DecimalPipe],
  templateUrl: './cash-deposits-page.html',
  styleUrl: './cash-deposits-page.css',
})
export class CashDepositsPage {
  private readonly cashDeposit = inject(CashDepositService);

  protected readonly amounts = this.cashDeposit.amounts('/master');
  protected readonly deposits = this.cashDeposit.deposits('/master');
  protected readonly action = new ApiAction();
  protected readonly amountRow = computed(() => {
    const { toCollect, withCouriers, sent, received } = this.amounts.value();
    return [
      { label: 'To collect on delivery', value: toCollect },
      { label: 'With couriers now', value: withCouriers },
      { label: 'Waiting for check', value: sent },
      { label: 'Received by Aasmit', value: received },
    ];
  });

  protected confirm(cashDepositId: number): Promise<void> {
    return this.save(() => this.cashDeposit.confirm(cashDepositId));
  }

  protected reject(cashDepositId: number, reason: string): Promise<void> {
    return this.save(() => this.cashDeposit.reject(cashDepositId, reason));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.amounts.reload();
    this.deposits.reload();
  }
}
