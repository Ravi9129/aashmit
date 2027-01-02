import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';
import { PinCodeService } from '../../services/pin-code.service';

/** "Deliver to 411001" above the navbar. Opens a small window to change it. */
@Component({
  selector: 'app-delivery-location',
  imports: [Icon],
  templateUrl: './delivery-location.html',
  styleUrl: './delivery-location.css',
})
export class DeliveryLocation {
  protected readonly pin = inject(PinCodeService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly problem = signal('');

  constructor() {
    afterNextRender(() => this.pin.restore());
  }

  protected open(): void {
    this.problem.set('');
    this.dialog().nativeElement.showModal();
  }

  protected async save(event: Event, pinCode: string): Promise<void> {
    event.preventDefault();
    this.problem.set((await this.pin.set(pinCode)).problem ?? '');
    if (!this.problem()) this.dialog().nativeElement.close();
  }
}
