import { computed, inject, Injectable, signal } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { StorageService } from '@shared/services/storage.service';
import { DeliveryCheck, DeliveryCheckAnswer } from '../models/delivery-check.model';
import { toDeliveryCheck } from '../utils/to-delivery-check';

const STORAGE_KEY = 'aasmit.pin-code';
const PATH = '/store/delivery-check';

/** The PIN code of the shopper, remembered in this browser. */
@Injectable({ providedIn: 'root' })
export class PinCodeService {
  private readonly api = inject(ApiClient);
  private readonly storage = inject(StorageService);
  private readonly saved = signal('');

  readonly pinCode = this.saved.asReadonly();
  private readonly check = this.api.load<DeliveryCheckAnswer, DeliveryCheck | null>(
    () => (this.saved() ? { path: PATH, query: { pinCode: this.saved() } } : undefined),
    null,
    toDeliveryCheck,
  );
  readonly result = this.check.value;
  readonly arrivesOn = computed(() => this.result()?.arrivesOn);

  restore(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (typeof stored === 'string') this.saved.set(stored);
  }

  /** Remembers the PIN code only when we deliver there. */
  async set(text: string): Promise<DeliveryCheck> {
    const pinCode = text.trim();
    if (!/^[1-9]\d{5}$/.test(pinCode)) return { problem: 'Enter a PIN code of 6 digits.' };
    try {
      const answer = await this.api.send(this.api.get<DeliveryCheckAnswer>(PATH, { pinCode }));
      const check = toDeliveryCheck(answer);
      if (check.arrivesOn) {
        this.saved.set(pinCode);
        this.storage.write(STORAGE_KEY, pinCode);
      }
      return check;
    } catch (error) {
      return { problem: apiErrorMessage(error) };
    }
  }
}
