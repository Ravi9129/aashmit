import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { CASH_DEPOSIT_STATUS_LABELS } from '../../data/cash-deposit-status.data';
import { CashDeposit } from '../../models/cash-deposit.model';

@Component({
  selector: 'app-cash-deposit-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, StatusBadge],
  templateUrl: './cash-deposit-table.html',
  styleUrl: './cash-deposit-table.css',
})
export class CashDepositTable {
  readonly deposits = input.required<readonly CashDeposit[]>();
  readonly mayDecide = input(false);
  /** Number of the deposit. */
  readonly confirmed = output<number>();
  readonly rejected = output<{ cashDepositId: number; reason: string }>();

  protected readonly labels = CASH_DEPOSIT_STATUS_LABELS;
  protected readonly rejectingId = signal<number | null>(null);

  protected reject(reason: string): void {
    this.rejected.emit({ cashDepositId: this.rejectingId()!, reason });
    this.rejectingId.set(null);
  }
}
