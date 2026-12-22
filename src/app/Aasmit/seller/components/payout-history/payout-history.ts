import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { PAYOUT_STATUS_LABELS } from '../../data/payout-status.data';
import { Payout } from '../../models/payout.model';

/** Payments the seller asked for. */

@Component({
  selector: 'app-payout-history',
  imports: [DatePipe, DecimalPipe, StatusBadge],
  templateUrl: './payout-history.html',
  styleUrl: './payout-history.css',
})
export class PayoutHistory {
  readonly payouts = input.required<readonly Payout[]>();
  protected readonly labels = PAYOUT_STATUS_LABELS;
}
