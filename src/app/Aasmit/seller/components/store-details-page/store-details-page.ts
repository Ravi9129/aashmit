import { Component, computed, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SessionService } from '@users/core/services/session.service';
import { SellerDetails } from '../../models/seller-account.model';
import { SellerAccountService } from '../../services/seller-account.service';
import { HolidayMode } from '../holiday-mode/holiday-mode';
import { SellerForm } from '../seller-form/seller-form';

@Component({
  selector: 'app-store-details-page',
  imports: [ConsolePage, HolidayMode, SellerForm],
  templateUrl: './store-details-page.html',
  styleUrl: './store-details-page.css',
})
export class StoreDetailsPage {
  private readonly sellerAccount = inject(SellerAccountService);
  private readonly sellerId = inject(SessionService).sellerId;
  protected readonly seller = computed(() => this.sellerAccount.sellerById(this.sellerId()));
  protected readonly isSaved = signal(false);

  protected save(details: SellerDetails): void {
    this.sellerAccount.updateDetails(this.sellerId(), details);
    this.isSaved.set(true);
  }
}
