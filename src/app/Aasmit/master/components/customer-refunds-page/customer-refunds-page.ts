import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { REFUND_STATE_LABELS } from '@users/data/refund-state.data';
import { RefundService } from '@users/services/refund.service';

/** Refunds to shoppers. */

@Component({
  selector: 'app-customer-refunds-page',
  imports: [
    AmountRow,
    ConsolePage,
    DecimalPipe,
    EmptyState,
    ReferenceForm,
    RouterLink,
    StatusBadge,
  ],
  templateUrl: './customer-refunds-page.html',
  styleUrl: './customer-refunds-page.css',
})
export class CustomerRefundsPage {
  private readonly refund = inject(RefundService);
  protected readonly refunds = this.refund.refunds;
  protected readonly labels = REFUND_STATE_LABELS;
  protected readonly amounts = computed(() =>
    [
      { label: 'To refund', state: 'due' },
      { label: 'UPI ID needed', state: 'needs-account' },
      { label: 'Refunded', state: 'paid' },
    ].map(({ label, state }) => ({
      label,
      value: this.refunds()
        .filter((item) => item.state === state)
        .reduce((sum, { amount }) => sum + amount, 0),
    })),
  );

  protected pay(orderId: string, reference: string): void {
    this.refund.markPaid(orderId, reference);
  }
}
