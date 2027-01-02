import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { PAYOUT_STATUS_LABELS } from '@seller/data/payout-status.data';
import { TeamPayout } from '@seller/models/payout.model';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { SellerPayoutService } from '../../services/seller-payout.service';

@Component({
  selector: 'app-seller-payouts-page',
  imports: [
    ConsolePage,
    DatePipe,
    DecimalPipe,
    EmptyState,
    ReasonDialog,
    ReferenceForm,
    StatusBadge,
  ],
  templateUrl: './seller-payouts-page.html',
  styleUrl: './seller-payouts-page.css',
})
export class SellerPayoutsPage {
  private readonly payout = inject(SellerPayoutService);

  protected readonly requests = this.payout.requests();
  protected readonly sellers = this.payout.balances();
  protected readonly action = new ApiAction();
  protected readonly labels = PAYOUT_STATUS_LABELS;
  protected readonly rejectingId = signal<number | null>(null);
  /** Sellers whose bank account was checked. */
  protected readonly verifiedSellers = computed(
    () =>
      new Set(
        this.sellers
          .value()
          .items.filter(({ bankAccount }) => bankAccount?.isVerified)
          .map(({ sellerId }) => sellerId),
      ),
  );

  protected orderNumbers({ orders }: TeamPayout): string {
    return orders.map(({ orderNumber }) => orderNumber).join(', ');
  }

  protected pay(payoutId: number, reference: string): Promise<void> {
    return this.save(() => this.payout.markPaid(payoutId, reference));
  }

  protected async reject(reason: string): Promise<void> {
    await this.save(() => this.payout.reject(this.rejectingId()!, reason));
    this.rejectingId.set(null);
  }

  protected verify(sellerId: number, changedAt: string): Promise<void> {
    return this.save(() => this.payout.verifyBankAccount(sellerId, changedAt));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.requests.reload();
    this.sellers.reload();
  }
}
