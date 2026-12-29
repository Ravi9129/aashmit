import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { GiftCardService } from '../../services/gift-card.service';

/** Every gift card. The code is hidden, so nobody in the team can use it. */
@Component({
  selector: 'app-master-gift-cards-page',
  imports: [ConsolePage, DatePipe, DecimalPipe, EmptyState],
  templateUrl: './master-gift-cards-page.html',
  styleUrl: './master-gift-cards-page.css',
})
export class MasterGiftCardsPage {
  private readonly giftCard = inject(GiftCardService);
  protected readonly cards = this.giftCard.cards;
  protected readonly unused = computed(() =>
    this.cards()
      .filter(({ redeemedBy, isBlocked }) => !redeemedBy && !isBlocked)
      .reduce((sum, { amount }) => sum + amount, 0),
  );

  protected setBlocked(id: string, isBlocked: boolean): void {
    this.giftCard.setBlocked(id, isBlocked);
  }
}
