import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { GiftCard, GiftCardDetails, StartedGiftCard } from '../models/gift-card.model';

const PATH = '/customer/gift-cards';

/** Gift cards the shopper bought. A code appears after the payment. */
@Injectable({ providedIn: 'root' })
export class GiftCardService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly cards = this.api.load<GiftCard[]>(() => (this.customerId() ? PATH : undefined), []);

  buy(details: GiftCardDetails): Promise<StartedGiftCard> {
    return this.api.send(this.api.post<StartedGiftCard>(PATH, details));
  }
}
