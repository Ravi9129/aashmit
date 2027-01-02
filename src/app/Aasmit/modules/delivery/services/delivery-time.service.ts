import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { DeliveryChoices } from '../models/delivery-choice.model';

/** Days and times that shoppers can choose at checkout. */
@Injectable({ providedIn: 'root' })
export class DeliveryTimeService {
  readonly choices = inject(ApiClient).load<DeliveryChoices>(() => '/store/delivery-times', {
    maxLaterDays: 0,
    times: [],
  });
}
