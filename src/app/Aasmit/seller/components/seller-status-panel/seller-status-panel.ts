import { Component, computed, inject, input } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { SELLER_STATUS_LABELS } from '../../data/seller-status.data';
import { SellerAccount, SellerDetails } from '../../models/seller-account.model';
import { SellerAccountService } from '../../services/seller-account.service';
import { SellerForm } from '../seller-form/seller-form';

/** For sellers who are waiting, not approved or stopped. */

@Component({
  selector: 'app-seller-status-panel',
  imports: [ConsolePage, SellerForm, StatusBadge],
  templateUrl: './seller-status-panel.html',
  styleUrl: './seller-status-panel.css',
})
export class SellerStatusPanel {
  private readonly sellerAccount = inject(SellerAccountService);
  readonly seller = input.required<SellerAccount>();
  protected readonly status = computed(() => SELLER_STATUS_LABELS[this.seller().status]);

  protected resend(details: SellerDetails): void {
    this.sellerAccount.updateDetails(this.seller().id, details);
  }
}
