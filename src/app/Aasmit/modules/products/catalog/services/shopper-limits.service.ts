import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';

interface ShopperLimits {
  /** Most pieces of one colour and size in a bag. */
  maximumQuantity: number;
  /** At this stock or below, shoppers see "Only 3 left" and sellers see a warning. */
  lowStock: number;
}

/** Limits that everyone may know. The master team sets them on the control page. */
@Injectable({ providedIn: 'root' })
export class ShopperLimitsService {
  readonly limits = inject(ApiClient).load<ShopperLimits>(() => '/store/limits', {
    // Until the answer is there. The API refuses more than it allows.
    maximumQuantity: 100,
    lowStock: 0,
  }).value;
}
