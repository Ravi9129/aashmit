import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { CASH_DEPOSIT_STATUS_LABELS } from '../../data/cash-deposit-status.data';
import { CashDeposit } from '../../models/cash-deposit.model';
import { CashDepositService } from '../../services/cash-deposit.service';

/** Deposits sent to Aasmit. The master team can also check them here. */

@Component({
  selector: 'app-cash-deposit-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, StatusBadge],
  templateUrl: './cash-deposit-table.html',
  styleUrl: './cash-deposit-table.css',
})
export class CashDepositTable {
  private readonly cashDeposit = inject(CashDepositService);
  readonly deposits = input.required<readonly CashDeposit[]>();
  readonly mayDecide = input(false);
  protected readonly labels = CASH_DEPOSIT_STATUS_LABELS;
  protected readonly rejectingId = signal<string | null>(null);

  protected confirm(id: string): void {
    this.cashDeposit.confirm(id);
  }

  protected reject(reason: string): void {
    this.cashDeposit.reject(this.rejectingId()!, reason);
    this.rejectingId.set(null);
  }
}
