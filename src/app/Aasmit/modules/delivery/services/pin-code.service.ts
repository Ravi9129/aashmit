import { computed, inject, Injectable, signal } from '@angular/core';
import { StorageService } from '@shared/services/storage.service';
import { DeliveryAreaService, DeliveryCheck } from './delivery-area.service';

const STORAGE_KEY = 'aasmit.pin-code';

/** The PIN code of the shopper, set once and used on every page. */
@Injectable({ providedIn: 'root' })
export class PinCodeService {
  private readonly deliveryArea = inject(DeliveryAreaService);
  private readonly storage = inject(StorageService);
  private readonly saved = signal('');

  /** Empty until the shopper sets one that we deliver to. */
  readonly pinCode = this.saved.asReadonly();
  readonly arrivesOn = computed(() =>
    this.saved() ? this.deliveryArea.check(this.saved()).arrivesOn : undefined,
  );

  /** Called after the first browser render, so server and browser markup match. */
  restore(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (typeof stored === 'string') this.saved.set(stored);
  }

  /** Saves the PIN code when we deliver there, and returns the answer for it. */
  set(text: string): DeliveryCheck {
    const pinCode = text.trim();
    const check = this.deliveryArea.check(pinCode);
    if (check.arrivesOn) {
      this.saved.set(pinCode);
      this.storage.write(STORAGE_KEY, pinCode);
    }
    return check;
  }
}
