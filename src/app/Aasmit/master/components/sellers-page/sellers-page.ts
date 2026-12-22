import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { SELLER_STATUS_LABELS } from '@seller/data/seller-status.data';
import { SellerStatus } from '@seller/models/seller-account.model';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { StatusBadge } from '@shared/components/status-badge/status-badge';

@Component({
  selector: 'app-sellers-page',
  imports: [ConsolePage, DatePipe, EmptyState, ReasonDialog, StatusBadge],
  templateUrl: './sellers-page.html',
  styleUrl: './sellers-page.css',
})
export class SellersPage {
  private readonly sellerAccount = inject(SellerAccountService);
  protected readonly sellers = this.sellerAccount.otherSellers;
  protected readonly labels = SELLER_STATUS_LABELS;
  /** Seller and new status that wait for a reason. */
  protected readonly pending = signal<{ id: string; status: SellerStatus } | null>(null);

  protected approve(id: string): void {
    this.sellerAccount.setStatus(id, 'approved');
  }

  protected setCashOnDelivery(id: string, isAllowed: boolean): void {
    this.sellerAccount.setCashOnDelivery(id, isAllowed);
  }

  protected confirm(reason: string): void {
    const pending = this.pending();
    if (pending) this.sellerAccount.setStatus(pending.id, pending.status, reason);
    this.pending.set(null);
  }
}
