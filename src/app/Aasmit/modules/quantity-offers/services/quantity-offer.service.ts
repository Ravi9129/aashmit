import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { QuantityOffer } from '../models/quantity-offer.model';

const PATH = '/master/quantity-offers';

/** More pieces in one bag cost less. Aasmit pays for it. */
@Injectable({ providedIn: 'root' })
export class QuantityOfferService {
  private readonly api = inject(ApiClient);

  list(): ApiData<QuantityOffer[]> {
    return this.api.load<QuantityOffer[]>(() => PATH, []);
  }

  save({ pieces, percent, isActive }: QuantityOffer): Promise<void> {
    return this.api.send(this.api.put(`${PATH}/${pieces}`, { percent, isActive }));
  }
}
