import { DatePipe } from '@angular/common';
import { Component, computed, inject, linkedSignal } from '@angular/core';
import { DeliveryAreaService } from '../../services/delivery-area.service';
import { PinCodeService } from '../../services/pin-code.service';

/** Expected delivery date for the PIN code of the shopper. */
@Component({
  selector: 'app-delivery-check',
  imports: [DatePipe],
  templateUrl: './delivery-check.html',
  styleUrl: './delivery-check.css',
})
export class DeliveryCheck {
  private readonly deliveryArea = inject(DeliveryAreaService);
  private readonly pin = inject(PinCodeService);

  /** Starts with the PIN code of the whole store, and can be one we do not deliver to. */
  protected readonly pinCode = linkedSignal(() => this.pin.pinCode());
  protected readonly result = computed(() =>
    this.pinCode() ? this.deliveryArea.check(this.pinCode()) : null,
  );

  protected check(event: Event, pinCode: string): void {
    event.preventDefault();
    this.pin.set(pinCode);
    this.pinCode.set(pinCode.trim());
  }
}
