import { Component, inject, input } from '@angular/core';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { SellerAccount } from '../../models/seller-account.model';
import { SellerAccountService } from '../../services/seller-account.service';

/** Takes the store of a seller off sale for a while. */
@Component({
  selector: 'app-holiday-mode',
  imports: [ToggleField],
  templateUrl: './holiday-mode.html',
  styleUrl: './holiday-mode.css',
})
export class HolidayMode {
  private readonly sellerAccount = inject(SellerAccountService);
  readonly seller = input.required<SellerAccount>();

  protected change(isAway: boolean): void {
    this.sellerAccount.setAway(this.seller().id, isAway);
  }
}
