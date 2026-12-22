import { DecimalPipe } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  ElementRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { createId } from '@shared/utils/create-id';
import { OnlinePayment } from '../../../../models/order.model';

/**
 * Stands in for the page of a payment provider. It never asks for card or bank details.
 * Replace it with the provider when the backend is ready.
 */

@Component({
  selector: 'app-test-payment-dialog',
  imports: [DecimalPipe],
  templateUrl: './test-payment-dialog.html',
  styleUrl: './test-payment-dialog.css',
})
export class TestPaymentDialog {
  readonly amount = input.required<number>();
  readonly open = input.required<boolean>();
  readonly paid = output<OnlinePayment>();
  readonly failed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly kinds: { value: OnlinePayment['kind']; label: string }[] = [
    { value: 'upi', label: 'UPI' },
    { value: 'card', label: 'Card' },
    { value: 'net-banking', label: 'Net banking' },
  ];
  protected readonly kind = signal<OnlinePayment['kind']>('upi');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open() && !dialog.open) dialog.showModal();
      if (!this.open() && dialog.open) dialog.close();
    });
  }

  protected pay(): void {
    this.paid.emit({
      kind: this.kind(),
      reference: createId('TEST'),
      paidOn: new Date().toISOString(),
    });
  }
}
