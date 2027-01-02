import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { REFUND_REASON_LABELS } from '@users/data/refund-reason.data';
import { REFUND_STATE_LABELS } from '@users/data/refund-state.data';
import { TeamRefund } from '@users/models/refund.model';
import { TeamRefundService } from '../../services/team-refund.service';

@Component({
  selector: 'app-customer-refunds-page',
  imports: [
    AmountRow,
    ConsolePage,
    DecimalPipe,
    EmptyState,
    Pager,
    ReferenceForm,
    RouterLink,
    StatusBadge,
  ],
  templateUrl: './customer-refunds-page.html',
  styleUrl: './customer-refunds-page.css',
})
export class CustomerRefundsPage {
  private readonly refund = inject(TeamRefundService);

  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly refunds = this.refund.refunds(this.page, this.pageSize);
  private readonly totals = this.refund.amounts();
  protected readonly action = new ApiAction();
  protected readonly reasons = REFUND_REASON_LABELS;
  protected readonly amounts = computed(() => {
    const { due, needsAccount, sending, paid } = this.totals.value();
    return [
      { label: 'To refund', value: due },
      { label: 'UPI ID needed', value: needsAccount },
      { label: 'On its way', value: sending },
      { label: 'Refunded', value: paid },
    ];
  });

  protected labelOf({ status, needsAccount }: TeamRefund) {
    return REFUND_STATE_LABELS[needsAccount ? 'needs-account' : status];
  }

  protected send(refundId: number): Promise<void> {
    return this.save(() => this.refund.send(refundId));
  }

  protected pay(refundId: number, reference: string): Promise<void> {
    return this.save(() => this.refund.markPaid(refundId, reference));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.refunds.reload();
    this.totals.reload();
  }
}
