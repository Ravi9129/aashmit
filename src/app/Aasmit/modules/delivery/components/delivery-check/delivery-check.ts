import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { PinCodeService } from '../../services/pin-code.service';

/** Expected delivery date for the PIN code of the shopper. */
@Component({
  selector: 'app-delivery-check',
  imports: [DatePipe],
  templateUrl: './delivery-check.html',
  styleUrl: './delivery-check.css',
})
export class DeliveryCheck {
  protected readonly pin = inject(PinCodeService);
  protected readonly problem = signal('');

  protected async check(event: Event, pinCode: string): Promise<void> {
    event.preventDefault();
    this.problem.set((await this.pin.set(pinCode)).problem ?? '');
  }
}
