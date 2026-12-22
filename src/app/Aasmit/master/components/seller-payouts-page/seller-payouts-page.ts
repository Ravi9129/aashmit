import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { PAYOUT_STATUS_LABELS } from '@seller/data/payout-status.data';
import { PayoutService } from '@seller/services/payout.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { SellerBankService } from '@seller/services/seller-bank.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { StatusBadge } from '@shared/components/status-badge/status-badge';

/** Payment requests of sellers and their bank accounts. It does not move money. */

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
  private readonly payout = inject(PayoutService);
  private readonly seller = inject(SellerAccountService);
  private readonly bank = inject(SellerBankService);
  protected readonly labels = PAYOUT_STATUS_LABELS;
  protected readonly rejectingId = signal<string | null>(null);

  protected readonly requests = computed(() =>
    this.payout.payouts().map((payout) => ({
      payout,
      sellerName: this.seller.sellerById(payout.sellerId)?.storeName ?? '',
      account: this.bank.accountOf(payout.sellerId),
    })),
  );
  protected readonly sellers = computed(() =>
    this.seller.otherSellers().map((seller) => ({
      seller,
      account: this.bank.accountOf(seller.id),
      onHold: this.payout.total(seller.id, 'on-hold'),
      ready: this.payout.total(seller.id, 'ready'),
      paid: this.payout.total(seller.id, 'paid'),
    })),
  );

  protected pay(id: string, reference: string): void {
    this.payout.markPaid(id, reference);
  }

  protected reject(reason: string): void {
    this.payout.reject(this.rejectingId()!, reason);
    this.rejectingId.set(null);
  }

  protected verify(sellerId: string): void {
    this.bank.verify(sellerId);
  }
}
