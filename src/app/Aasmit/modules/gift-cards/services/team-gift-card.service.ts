import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamGiftCards } from '../models/team-gift-card.model';

const PATH = '/master/gift-cards';

@Injectable({ providedIn: 'root' })
export class TeamGiftCardService {
  private readonly api = inject(ApiClient);

  list(): ApiData<TeamGiftCards> {
    return this.api.load<TeamGiftCards>(() => ({ path: PATH, query: { pageSize: 100 } }), {
      unusedAmount: 0,
      giftCards: { items: [], total: 0 },
    });
  }

  setBlocked(giftCardId: number, isBlocked: boolean): Promise<void> {
    return this.api.send(this.api.put(`${PATH}/${giftCardId}/blocked`, { isBlocked }));
  }
}
