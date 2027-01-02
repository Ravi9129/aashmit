import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { PaymentFailure, PaymentRequest } from '@modules/payments/models/payment.model';
import { OnlinePaymentWindow } from '@modules/payments/components/online-payment/online-payment';
import { PageHeader } from '@shared/components/page-header/page-header';
import { GiftCardDetails } from '../../models/gift-card.model';
import { GiftCardService } from '../../services/gift-card.service';
import { GiftCardForm } from '../gift-card-form/gift-card-form';
import { GiftCardTile } from '../gift-card-tile/gift-card-tile';

/** Buy a gift card and see the ones you bought. */
@Component({
  selector: 'app-gift-cards-page',
  imports: [GiftCardForm, GiftCardTile, OnlinePaymentWindow, PageHeader, RouterLink],
  templateUrl: './gift-cards-page.html',
  styleUrl: './gift-cards-page.css',
})
export class GiftCardsPage {
  private readonly giftCard = inject(GiftCardService);

  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly cards = this.giftCard.cards.value;
  /** Set while the shopper pays. */
  protected readonly paymentRequest = signal<PaymentRequest | null>(null);
  protected readonly message = signal('');

  protected async pay(details: GiftCardDetails): Promise<void> {
    this.message.set('');
    try {
      const { payment } = await this.giftCard.buy(details);
      this.paymentRequest.set({ payment, description: 'Gift card' });
    } catch (error) {
      this.message.set(apiErrorMessage(error));
    }
  }

  protected finish(): void {
    this.paymentRequest.set(null);
    this.message.set('Your gift card is ready. Copy the code and send it.');
    this.giftCard.cards.reload();
  }

  protected fail({ reason }: PaymentFailure): void {
    this.paymentRequest.set(null);
    this.message.set(reason);
  }
}
