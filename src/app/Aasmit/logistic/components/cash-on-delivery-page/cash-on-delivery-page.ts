import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { CashDepositService } from '../../services/cash-deposit.service';
import { CashDepositTable } from '../cash-deposit-table/cash-deposit-table';

/** Cash collected from shoppers, and what each courier still has to deposit. */

@Component({
  selector: 'app-cash-on-delivery-page',
  imports: [AmountRow, CashDepositTable, ConsolePage, DecimalPipe, EmptyState, ReferenceForm],
  templateUrl: './cash-on-delivery-page.html',
  styleUrl: './cash-on-delivery-page.css',
})
export class CashOnDeliveryPage {
  private readonly cashDeposit = inject(CashDepositService);
  protected readonly toCollect = this.cashDeposit.toCollect;
  protected readonly inHand = this.cashDeposit.inHand;
  protected readonly deposits = this.cashDeposit.deposits;
  protected readonly amounts = computed(() => [
    { label: 'To collect on delivery', value: this.toCollect() },
    { label: 'With couriers now', value: this.inHand().reduce((sum, i) => sum + i.amount, 0) },
    { label: 'Waiting for check', value: this.cashDeposit.total('sent') },
    { label: 'Received by Aasmit', value: this.cashDeposit.total('received') },
  ]);

  protected deposit(courierName: string, reference: string): void {
    this.cashDeposit.deposit(courierName, reference);
  }
}
