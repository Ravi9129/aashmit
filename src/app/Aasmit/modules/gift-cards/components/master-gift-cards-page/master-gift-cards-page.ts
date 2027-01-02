import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { TeamGiftCard } from '../../models/team-gift-card.model';
import { TeamGiftCardService } from '../../services/team-gift-card.service';

/** Every gift card. The code is hidden, so nobody in the team can use it. */
@Component({
  selector: 'app-master-gift-cards-page',
  imports: [ConsolePage, DatePipe, DecimalPipe, EmptyState],
  templateUrl: './master-gift-cards-page.html',
  styleUrl: './master-gift-cards-page.css',
})
export class MasterGiftCardsPage {
  private readonly giftCard = inject(TeamGiftCardService);
  protected readonly cards = this.giftCard.list();
  protected readonly action = new ApiAction();

  protected async setBlocked({ giftCardId, isBlocked }: TeamGiftCard): Promise<void> {
    await this.action.run(() => this.giftCard.setBlocked(giftCardId, !isBlocked));
    this.cards.reload();
  }
}
