import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { CourierCash } from '../../models/cash-deposit.model';
import { CashDepositService } from '../../services/cash-deposit.service';
import { CashDepositTable } from '../cash-deposit-table/cash-deposit-table';

@Component({
  selector: 'app-cash-on-delivery-page',
  imports: [AmountRow, CashDepositTable, ConsolePage, DecimalPipe, EmptyState, ReferenceForm],
  templateUrl: './cash-on-delivery-page.html',
  styleUrl: './cash-on-delivery-page.css',
})
export class CashOnDeliveryPage {
  private readonly cashDeposit = inject(CashDepositService);

  protected readonly amounts = this.cashDeposit.amounts('/logistic');
  protected readonly deposits = this.cashDeposit.deposits('/logistic');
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

  protected async deposit(cash: CourierCash, reference: string): Promise<void> {
    await this.action.run(() => this.cashDeposit.send(cash, reference));
    this.amounts.reload();
    this.deposits.reload();
  }
}
