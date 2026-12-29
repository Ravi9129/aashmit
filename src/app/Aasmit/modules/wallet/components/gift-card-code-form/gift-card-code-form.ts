import { Component, inject, input, signal } from '@angular/core';
import { GiftCardService } from '@modules/gift-cards/services/gift-card.service';

/** Adds the money of a gift card to the wallet. */
@Component({
  selector: 'app-gift-card-code-form',
  templateUrl: './gift-card-code-form.html',
  styleUrl: './gift-card-code-form.css',
})
export class GiftCardCodeForm {
  private readonly giftCard = inject(GiftCardService);
  readonly customerId = input.required<string>();
  protected readonly result = signal<{ text: string; isProblem: boolean } | null>(null);

  protected add(event: Event, field: HTMLInputElement): void {
    event.preventDefault();
    const problem = this.giftCard.redeem(field.value, this.customerId());
    this.result.set({ text: problem ?? 'Added to your wallet.', isProblem: !!problem });
    if (!problem) field.value = '';
  }
}
