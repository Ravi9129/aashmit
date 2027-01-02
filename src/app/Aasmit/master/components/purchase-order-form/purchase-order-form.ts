import { Component, computed, effect, inject, input, output } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { VendorPriceList } from '@modules/vendor-prices/components/vendor-price-list/vendor-price-list';
import { VendorPrice } from '@modules/vendor-prices/models/vendor-price.model';
import { FormField } from '@shared/components/form-field/form-field';
import { optionLabel } from '@shared/utils/product-variants';
import { OwnProduct, PurchaseOrderDetails } from '@vendor/models/purchase-order.model';
import { Vendor } from '@vendor/models/vendor.model';

@Component({
  selector: 'app-purchase-order-form',
  imports: [FormField, ReactiveFormsModule, VendorPriceList],
  templateUrl: './purchase-order-form.html',
  styleUrl: './purchase-order-form.css',
})
export class PurchaseOrderForm {
  readonly vendors = input.required<readonly Vendor[]>();
  readonly products = input.required<readonly OwnProduct[]>();
  /** Filled in from the stock planning page. */
  readonly draft = input<{ productId: string; variantId: string; quantity: number }>();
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
    ...this.vendors()
      .filter(({ isActive }) => isActive)
      .map(({ vendorId, name }) => ({ value: `${vendorId}`, label: name })),
  ]);
  protected readonly productOptions = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.products().map(({ productId, name }) => ({ value: `${productId}`, label: name })),
  ]);
  protected readonly variantOptions = computed(() => {
    const product = this.products().find(({ productId }) => `${productId}` === this.productId());
    return [
      { value: '', label: 'Choose colour and size' },
      ...(product?.variants ?? []).map(({ productVariantId, color, size, stock }) => ({
        value: `${productVariantId}`,
        label: `${optionLabel({ color, size: size ?? undefined })} (${stock} in stock)`,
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
    this.form.patchValue({ vendorId: `${vendorId}`, unitCost, quantity });
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { vendorId, variantId, quantity, unitCost, neededBy } = this.form.getRawValue();
    this.saved.emit({
      vendorId: Number(vendorId),
      productVariantId: Number(variantId),
      quantity,
      unitCost,
      neededBy,
    });
    this.form.reset();
  }
}
