import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { StatusLabel } from '@shared/models/badge.model';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { REFUND_REASON_LABELS } from '../../../../data/refund-reason.data';
import { REFUND_STATE_LABELS } from '../../../../data/refund-state.data';
import { CustomerRefund } from '../../../../models/customer-refund.model';

@Component({
  selector: 'app-refund-list',
  imports: [DatePipe, DecimalPipe, StatusBadge],
  templateUrl: './refund-list.html',
  styleUrl: './refund-list.css',
})
export class RefundList {
  readonly refunds = input.required<readonly CustomerRefund[]>();

  protected labelOf({ status, needsAccount }: CustomerRefund): StatusLabel {
    if (needsAccount) return REFUND_STATE_LABELS['needs-account'];
    return REFUND_STATE_LABELS[status];
  }

  protected readonly reasons = REFUND_REASON_LABELS;
}
