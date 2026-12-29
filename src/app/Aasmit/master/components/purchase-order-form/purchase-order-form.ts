import { Component, computed, effect, inject, input, output } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { VendorPriceList } from '@modules/vendor-prices/components/vendor-price-list/vendor-price-list';
import { VendorPrice } from '@modules/vendor-prices/models/vendor-price.model';
import { FormField } from '@shared/components/form-field/form-field';
import { Product } from '@shared/models/product.model';
import { optionLabel } from '@shared/utils/product-variants';
import { PurchaseOrderDetails } from '@vendor/models/purchase-order.model';
import { Vendor } from '@vendor/models/vendor.model';

@Component({
  selector: 'app-purchase-order-form',
  imports: [FormField, ReactiveFormsModule, VendorPriceList],
  templateUrl: './purchase-order-form.html',
  styleUrl: './purchase-order-form.css',
})
export class PurchaseOrderForm {
  readonly vendors = input.required<readonly Vendor[]>();
  readonly products = input.required<readonly Product[]>();
  /** Filled in from the stock planning page. */
  readonly draft = input<Pick<PurchaseOrderDetails, 'productId' | 'variantId' | 'quantity'>>();
  readonly saved = output<PurchaseOrderDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    vendorId: ['', Validators.required],
    productId: ['', Validators.required],
    variantId: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    unitCost: [0, [Validators.required, Validators.min(1)]],
    neededBy: ['', Validators.required],
  });
  protected readonly productId = toSignal(this.form.controls.productId.valueChanges);

  protected readonly vendorOptions = computed(() => [
    { value: '', label: 'Choose a vendor' },
    ...this.vendors().map(({ id, name }) => ({ value: id, label: name })),
  ]);
  protected readonly productOptions = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.products().map(({ id, name }) => ({ value: id, label: name })),
  ]);
  protected readonly variantOptions = computed(() => {
    const product = this.products().find(({ id }) => id === this.productId());
    return [
      { value: '', label: 'Choose colour and size' },
      ...(product?.variants ?? []).map((variant) => ({
        value: variant.id,
        label: `${optionLabel(variant)} (${variant.stock} in stock)`,
      })),
    ];
  });

  constructor() {
    // Options of the earlier product do not fit the new one.
    this.form.controls.productId.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.form.controls.variantId.reset());
    effect(() => {
      const draft = this.draft();
      if (draft) this.form.patchValue(draft);
    });
  }

  protected usePrice({ vendorId, unitCost, minimumPieces }: VendorPrice): void {
    const quantity = Math.max(this.form.controls.quantity.value, minimumPieces);
    this.form.patchValue({ vendorId, unitCost, quantity });
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.saved.emit(this.form.getRawValue());
    this.form.reset();
  }
}
