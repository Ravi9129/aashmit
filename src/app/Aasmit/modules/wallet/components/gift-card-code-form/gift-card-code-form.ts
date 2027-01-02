import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { cleanGiftCardCode } from '@modules/gift-cards/utils/gift-card-code';
import { WalletService } from '../../services/wallet.service';

/** Adds the money of a gift card to the wallet. */
@Component({
  selector: 'app-gift-card-code-form',
  templateUrl: './gift-card-code-form.html',
  styleUrl: './gift-card-code-form.css',
})
export class GiftCardCodeForm {
  private readonly wallet = inject(WalletService);

  protected readonly result = signal<{ text: string; isProblem: boolean } | null>(null);

  protected async add(event: Event, field: HTMLInputElement): Promise<void> {
    event.preventDefault();
    try {
      await this.wallet.redeem(cleanGiftCardCode(field.value));
      this.result.set({ text: 'Added to your wallet.', isProblem: false });
      field.value = '';
    } catch (error) {
      this.result.set({ text: apiErrorMessage(error), isProblem: true });
    }
  }
}
