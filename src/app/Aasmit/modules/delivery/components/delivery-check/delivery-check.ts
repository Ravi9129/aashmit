import { DatePipe } from '@angular/common';
import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { StorageService } from '@shared/services/storage.service';
import { DeliveryAreaService } from '../../services/delivery-area.service';

import { DeliveryCheck as DeliveryCheckResult } from '../../services/delivery-area.service';

const STORAGE_KEY = 'aasmit.pin-code';

/** Expected delivery date for the PIN code of the shopper. */
@Component({
  selector: 'app-delivery-check',
  imports: [DatePipe],
  templateUrl: './delivery-check.html',
  styleUrl: './delivery-check.css',
})
export class DeliveryCheck {
  private readonly deliveryArea = inject(DeliveryAreaService);
  private readonly storage = inject(StorageService);

  protected readonly pinCode = signal('');
  protected readonly result = computed<DeliveryCheckResult | null>(() =>
    this.pinCode() ? this.deliveryArea.check(this.pinCode()) : null,
  );

  constructor() {
    afterNextRender(() => {
      const saved = this.storage.read(STORAGE_KEY);
      if (typeof saved === 'string') this.pinCode.set(saved);
    });
  }

  protected check(event: Event, pinCode: string): void {
    event.preventDefault();
    this.pinCode.set(pinCode.trim());
    if (!this.result()?.problem) this.storage.write(STORAGE_KEY, this.pinCode());
  }
}
