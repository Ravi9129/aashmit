import { Component, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { PurchaseOrder, StockReceipt } from '../../models/purchase-order.model';

/** Counting and checking a delivery of a vendor. */
@Component({
  selector: 'app-receive-stock-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './receive-stock-form.html',
  styleUrl: './receive-stock-form.css',
})
export class ReceiveStockForm {
  readonly order = input.required<PurchaseOrder>();
  readonly received = output<StockReceipt>();
  readonly closed = output<void>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    goodPieces: [0, [Validators.required, Validators.min(0)]],
    damagedPieces: [0, [Validators.required, Validators.min(0)]],
    note: [''],
  });
  protected readonly isTooMany = signal(false);

  constructor() {
    effect(() => this.form.controls.goodPieces.setValue(this.order().quantity));
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { goodPieces, damagedPieces, note } = this.form.getRawValue();
    this.isTooMany.set(goodPieces + damagedPieces > this.order().quantity);
    if (this.isTooMany()) return;
    this.received.emit({
      goodPieces: Math.trunc(goodPieces),
      damagedPieces: Math.trunc(damagedPieces),
      note: note.trim(),
    });
  }
}
