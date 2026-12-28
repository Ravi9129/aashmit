import { rupees } from '@shared/utils/rupees';
import { Component, computed, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { Product } from '@shared/models/product.model';

/** Picks a product, a lower price and an end time. */
@Component({
  selector: 'app-deal-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './deal-editor.html',
  styleUrl: './deal-editor.css',
})
export class DealEditor {
  readonly products = input.required<readonly Product[]>();
  readonly problem = input<string | null>(null);
  readonly started = output<{ product: Product; price: number; endsOn: string }>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    productId: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    endsOn: ['', Validators.required],
  });
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.products().map(({ id, name, price }) => ({
      value: id,
      label: `${name} (${rupees(price)})`,
    })),
  ]);

  protected start(): void {
    this.form.markAllAsTouched();
    const { productId, price, endsOn } = this.form.getRawValue();
    const product = this.products().find(({ id }) => id === productId);
    if (this.form.valid && product) this.started.emit({ product, price, endsOn });
  }
}
