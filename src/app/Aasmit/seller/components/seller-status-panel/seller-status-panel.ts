import { Component, computed, inject, input, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { SELLER_STATUS_LABELS } from '../../data/seller-status.data';
import { SellerCompany, SellerCompanyDetails } from '../../models/seller-company.model';
import { SellerCompanyService } from '../../services/seller-company.service';
import { SellerForm } from '../seller-form/seller-form';

/** For sellers who are waiting, not approved or stopped. */

@Component({
  selector: 'app-seller-status-panel',
  imports: [ConsolePage, SellerForm, StatusBadge],
  templateUrl: './seller-status-panel.html',
  styleUrl: './seller-status-panel.css',
})
export class SellerStatusPanel {
  private readonly sellerCompany = inject(SellerCompanyService);
  readonly seller = input.required<SellerCompany>();
  protected readonly status = computed(() => SELLER_STATUS_LABELS[this.seller().status]);

  protected readonly problem = signal('');

  protected async resend(details: SellerCompanyDetails): Promise<void> {
    this.problem.set('');
    try {
      await this.sellerCompany.saveDetails(details);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
