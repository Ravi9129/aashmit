import { Component, computed, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TeamProduct } from '@modules/products/catalog/models/team-product.model';
import { FormField } from '@shared/components/form-field/form-field';
import { rupees } from '@shared/utils/rupees';
import { DealStart } from '../../models/deal-start.model';

/** Picks a product, a lower price and an end time. */
@Component({
  selector: 'app-deal-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './deal-editor.html',
  styleUrl: './deal-editor.css',
})
export class DealEditor {
  readonly products = input.required<readonly TeamProduct[]>();
  readonly started = output<DealStart>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    productId: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    endsAt: ['', Validators.required],
  });
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.products().map(({ productId, name, price }) => ({
      value: `${productId}`,
      label: `${name} (${rupees(price)})`,
    })),
  ]);

  protected start(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { productId, price, endsAt } = this.form.getRawValue();
    this.started.emit({
      productId: Number(productId),
      price,
      endsAt: new Date(endsAt).toISOString(),
    });
  }
}
