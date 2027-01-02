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
import { PaymentKind } from '../../models/payment.model';

/**
 * Stands in for Razorpay while no keys are set (see .env.example). It never asks for card or
 * bank details.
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
  readonly paid = output<PaymentKind>();
  readonly failed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly kinds: { value: PaymentKind; label: string }[] = [
    { value: 'upi', label: 'UPI' },
    { value: 'card', label: 'Card' },
    { value: 'net-banking', label: 'Net banking' },
  ];
  protected readonly kind = signal<PaymentKind>('upi');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open() && !dialog.open) dialog.showModal();
      if (!this.open() && dialog.open) dialog.close();
    });
  }

  protected pay(): void {
    this.paid.emit(this.kind());
  }
}
