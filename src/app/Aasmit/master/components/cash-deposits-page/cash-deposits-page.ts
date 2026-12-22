import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { CashDepositTable } from '@logistic/components/cash-deposit-table/cash-deposit-table';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { ConsolePage } from '@shared/components/console-page/console-page';

/** Checks the cash that couriers deposited. */

@Component({
  selector: 'app-cash-deposits-page',
  imports: [AmountRow, CashDepositTable, ConsolePage, DecimalPipe],
  templateUrl: './cash-deposits-page.html',
  styleUrl: './cash-deposits-page.css',
})
export class CashDepositsPage {
  private readonly cashDeposit = inject(CashDepositService);
  protected readonly deposits = this.cashDeposit.deposits;
  protected readonly inHand = this.cashDeposit.inHand;
  protected readonly amounts = computed(() => [
    { label: 'To collect on delivery', value: this.cashDeposit.toCollect() },
    { label: 'With couriers now', value: this.inHand().reduce((sum, i) => sum + i.amount, 0) },
    { label: 'Waiting for check', value: this.cashDeposit.total('sent') },
    { label: 'Received', value: this.cashDeposit.total('received') },
  ]);
}
