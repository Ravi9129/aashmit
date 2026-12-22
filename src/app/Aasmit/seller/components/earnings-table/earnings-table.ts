import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { paymentText } from '@modules/orders/utils/payment-text';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { EARNING_STATE_LABELS } from '../../data/payout-status.data';
import { SellerEarning } from '../../models/payout.model';

/** Sales, deductions and result of each delivered order. */

@Component({
  selector: 'app-earnings-table',
  imports: [DecimalPipe, EmptyState, RouterLink, StatusBadge],
  templateUrl: './earnings-table.html',
  styleUrl: './earnings-table.css',
})
export class EarningsTable {
  readonly earnings = input.required<readonly SellerEarning[]>();
  readonly showState = input(true);
  protected readonly labels = EARNING_STATE_LABELS;
  protected readonly paymentText = paymentText;
}
