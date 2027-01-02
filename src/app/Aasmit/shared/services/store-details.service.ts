import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { StoreDetails } from '../models/store-details.model';

const NOT_FILLED: StoreDetails = {
  legalName: '',
  address: '',
  jurisdictionCity: '',
  grievanceOfficer: '',
  supportEmail: '',
};

/** Company details for the footer, the receipts and the policies. */
@Injectable({ providedIn: 'root' })
export class StoreDetailsService {
  private readonly api = inject(ApiClient);
  private readonly answer = this.api.load<StoreDetails>(() => '/store/details', NOT_FILLED);

  readonly details = this.answer.value;
  readonly isLoaded = this.answer.isLoaded;

  /** Only for the master team. */
  async save(details: StoreDetails): Promise<void> {
    this.answer.set(await this.api.send(this.api.put<StoreDetails>('/master/details', details)));
  }
}
