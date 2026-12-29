import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { GiftCard } from '../../models/gift-card.model';
import { readableGiftCardCode } from '../../utils/gift-card-code';

/** One gift card that looks like a card, with its code. */
@Component({
  selector: 'app-gift-card-tile',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './gift-card-tile.html',
  styleUrl: './gift-card-tile.css',
})
export class GiftCardTile {
  readonly card = input.required<GiftCard>();
  protected readonly code = computed(() => readableGiftCardCode(this.card().id));
  protected readonly isCopied = signal(false);

  protected copy(): void {
    void navigator.clipboard?.writeText(this.code()).then(() => this.isCopied.set(true));
  }
}
