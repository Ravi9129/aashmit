import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { REFUND_STATE_LABELS } from '../../../../data/refund-state.data';
import { Refund } from '../../../../models/refund.model';

@Component({
  selector: 'app-refund-list',
  imports: [DatePipe, DecimalPipe, StatusBadge],
  templateUrl: './refund-list.html',
  styleUrl: './refund-list.css',
})
export class RefundList {
  readonly refunds = input.required<readonly Refund[]>();
  protected readonly labels = REFUND_STATE_LABELS;
}
