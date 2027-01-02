import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { OnlinePayment } from '@modules/orders/models/order.model';
import { OnlinePaymentWindow } from '@modules/payments/components/online-payment/online-payment';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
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
  private readonly customerId = inject(SessionService).customerId;
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly cards = computed(() => this.giftCard.boughtBy(this.customerId()));
  /** The card that is being paid. */
  protected readonly details = signal<GiftCardDetails | null>(null);
  protected readonly paymentRequest = computed(() => {
    const details = this.details();
    return details && { amount: details.amount, description: 'Gift card' };
  });
  protected readonly message = signal('');

  protected pay(details: GiftCardDetails): void {
    this.message.set('');
    this.details.set(details);
  }

  protected finish({ reference }: OnlinePayment): void {
    const details = this.details();
    if (!details) return;
    this.giftCard.create(this.customerId(), details, reference);
    this.details.set(null);
    this.message.set('Your gift card is ready. Copy the code and send it.');
  }

  protected fail(reason: string): void {
    this.details.set(null);
    this.message.set(reason);
  }
}
