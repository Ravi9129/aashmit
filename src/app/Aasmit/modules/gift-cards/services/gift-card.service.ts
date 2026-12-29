import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { GiftCard, GiftCardDetails } from '../models/gift-card.model';
import { cleanGiftCardCode, createGiftCardCode } from '../utils/gift-card-code';

/** Buying and using gift cards. The backend must create the codes and check every use. */
@Injectable({ providedIn: 'root' })
export class GiftCardService {
  private readonly records = inject(LocalCollectionService).open<GiftCard>('gift-cards', []);

  /** Newest first. */
  readonly cards = computed(() =>
    [...this.records.all()].sort((a, b) => b.boughtOn.localeCompare(a.boughtOn)),
  );

  boughtBy(customerId: string): GiftCard[] {
    return this.cards().filter((card) => card.buyerId === customerId);
  }

  redeemedBy(customerId: string): GiftCard[] {
    return this.cards().filter((card) => card.redeemedBy === customerId);
  }

  /** Called after the payment worked. */
  create(buyerId: string, details: GiftCardDetails, paymentReference: string): GiftCard {
    const card: GiftCard = {
      ...details,
      id: createGiftCardCode(),
      buyerId,
      paymentReference,
      boughtOn: new Date().toISOString(),
    };
    this.records.save(card);
    return card;
  }

  /** Puts the amount in the wallet. Returns why it did not work, or null. */
  redeem(code: string, customerId: string): string | null {
    const card = this.records.find(cleanGiftCardCode(code));
    if (!card) return 'This code is not right. Check the letters and digits.';
    if (card.isBlocked) return 'This gift card was stopped. Please ask our support team.';
    if (card.redeemedBy) return 'This gift card was already used.';
    this.records.update(card.id, { redeemedBy: customerId, redeemedOn: new Date().toISOString() });
    return null;
  }

  /** Only a card that nobody used can be stopped. */
  setBlocked(id: string, isBlocked: boolean): void {
    if (!this.records.find(id)?.redeemedBy) this.records.update(id, { isBlocked });
  }
}
