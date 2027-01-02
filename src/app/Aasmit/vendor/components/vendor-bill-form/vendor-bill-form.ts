import { rupees } from '@shared/utils/rupees';
import { Component, computed, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { PurchaseOrder } from '../../models/purchase-order.model';
import { VendorBillDetails } from '../../models/vendor-bill.model';

@Component({
  selector: 'app-vendor-bill-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './vendor-bill-form.html',
  styleUrl: './vendor-bill-form.css',
})
export class VendorBillForm {
  readonly orders = input.required<readonly PurchaseOrder[]>();
  /** Problem found after sending. */
  readonly problem = input('');
  readonly sent = output<VendorBillDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    purchaseOrderId: ['', Validators.required],
    invoiceNumber: ['', [Validators.required, Validators.pattern(/\S/)]],
    tax: [0, [Validators.required, Validators.min(0)]],
  });
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a purchase order' },
    ...this.orders().map((order) => ({
      value: `${order.purchaseOrderId}`,
      label: `${order.purchaseOrderNumber}, ${rupees((order.goodPieces ?? 0) * order.unitCost)}`,
    })),
  ]);

  protected send(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { purchaseOrderId, ...details } = this.form.getRawValue();
    this.sent.emit({ ...details, purchaseOrderId: Number(purchaseOrderId) });
  }
}
