import { Component, computed, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { VendorPriceDetails, VendorProduct } from '../../models/vendor-price.model';

/** A vendor offers a price for a product of our own store. */
@Component({
  selector: 'app-vendor-price-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './vendor-price-form.html',
  styleUrl: './vendor-price-form.css',
})
export class VendorPriceForm {
  readonly products = input.required<readonly VendorProduct[]>();
  readonly saved = output<VendorPriceDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    productId: ['', Validators.required],
    unitCost: [0, [Validators.required, Validators.min(1)]],
    minimumPieces: [1, [Validators.required, Validators.min(1)]],
    readyInDays: [7, [Validators.required, Validators.min(1), Validators.max(180)]],
  });
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.products().map(({ productId, name }) => ({ value: `${productId}`, label: name })),
  ]);

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { productId, ...price } = this.form.getRawValue();
    this.saved.emit({ ...price, productId: Number(productId) });
    this.form.reset();
  }
}
