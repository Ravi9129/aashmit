import { Component, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Order } from '@modules/orders/models/order.model';
import { RETURN_REASONS, ReturnRequest } from '@modules/orders/models/return-request.model';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { FormField } from '@shared/components/form-field/form-field';
import { optionLabel } from '@shared/utils/product-variants';

/** Pick products, a reason, and a refund or replacement. */

@Component({
  selector: 'app-return-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './return-form.html',
  styleUrl: './return-form.css',
})
export class ReturnForm {
  private readonly returnRequest = inject(ReturnRequestService);

  readonly order = input.required<Order>();
  readonly sent = output<void>();

  protected readonly optionLabel = optionLabel;
  protected readonly reasons = [
    { value: '', label: 'Choose a reason' },
    ...RETURN_REASONS.map((reason) => ({ value: reason, label: reason })),
  ];
  protected readonly resolutions = [
    { value: 'refund', label: 'Refund' },
    { value: 'replacement', label: 'Replacement' },
  ];
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    reason: ['', Validators.required],
    resolution: ['refund' as ReturnRequest['resolution']],
    note: [''],
  });
  /** Pieces to return for each line, by position. */
  protected readonly quantities = signal<Record<number, number>>({});
  protected readonly isEmpty = signal(false);

  constructor() {
    this.form.controls.reason.setValue(RETURN_REASONS[0]);
  }

  protected countsFor(quantity: number): number[] {
    return Array.from({ length: quantity + 1 }, (_, index) => index);
  }

  protected setQuantity(index: number, value: string): void {
    this.quantities.update((quantities) => ({ ...quantities, [index]: Number(value) }));
    this.isEmpty.set(false);
  }

  protected send(): void {
    const lines = this.order().lines.flatMap(
      ({ productId, variantId, name, color, size }, index) => {
        const quantity = this.quantities()[index] ?? 0;
        return quantity ? [{ productId, variantId, name, color, size, quantity }] : [];
      },
    );
    this.isEmpty.set(!lines.length);
    this.form.markAllAsTouched();
    if (!lines.length || this.form.invalid) return;
    this.returnRequest.request(this.order(), { lines, ...this.form.getRawValue() });
    this.sent.emit();
  }
}
