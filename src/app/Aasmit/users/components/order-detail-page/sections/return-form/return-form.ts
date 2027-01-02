import { Component, computed, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Order } from '@modules/orders/models/order.model';
import { ReturnRequest } from '@modules/orders/models/return-request.model';
import { CustomerOrder } from '@modules/orders/models/customer-order.model';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';
import { ReturnReasonService } from '@modules/orders/services/return-reason.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { FormField } from '@shared/components/form-field/form-field';
import { optionLabel } from '@shared/utils/product-variants';
import { ExchangeChoice } from '../exchange-options/exchange-options';
import { ExchangeOptions } from '../exchange-options/exchange-options';

/** Pick products, a reason, and a refund or replacement. */

@Component({
  selector: 'app-return-form',
  imports: [ExchangeOptions, FormField, ReactiveFormsModule],
  templateUrl: './return-form.html',
  styleUrl: './return-form.css',
})
export class ReturnForm {
  private readonly customerOrder = inject(CustomerOrderService);

  readonly order = input.required<Order>();
  readonly sent = output<CustomerOrder>();

  protected readonly optionLabel = optionLabel;
  private readonly reasonList = inject(ReturnReasonService).reasons.value;
  protected readonly reasons = computed(() => [
    { value: '', label: 'Choose a reason' },
    ...this.reasonList().map(({ returnReasonId, text }) => ({
      value: `${returnReasonId}`,
      label: text,
    })),
  ]);
  protected readonly problem = signal('');
  protected readonly resolutions = [
    { value: 'refund', label: 'Refund my money' },
    { value: 'exchange', label: 'Send another colour or size' },
    { value: 'replacement', label: 'Send the same product again' },
  ];
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    reason: ['', Validators.required],
    resolution: ['refund' as ReturnRequest['resolution']],
    note: [''],
  });
  /** Pieces to return for each line, by position. */
  protected readonly quantities = signal<Record<number, number>>({});
  /** New option for each line, by position. */
  private readonly exchanges = signal<Record<number, ExchangeChoice | null>>({});
  private readonly resolution = toSignal(this.form.controls.resolution.valueChanges);
  protected readonly exchangeLines = computed(() =>
    this.resolution() === 'exchange'
      ? this.order().lines.flatMap((line, index) => {
          const quantity = this.quantities()[index] ?? 0;
          return quantity ? [{ line, index, quantity }] : [];
        })
      : [],
  );
  protected readonly isEmpty = signal(false);
  protected readonly isExchangeMissing = signal(false);

  protected countsFor(quantity: number): number[] {
    return Array.from({ length: quantity + 1 }, (_, index) => index);
  }

  protected setQuantity(index: number, value: string): void {
    this.quantities.update((quantities) => ({ ...quantities, [index]: Number(value) }));
    this.isEmpty.set(false);
    // Another number of pieces can need another option.
    this.setExchange(index, null);
  }

  protected setExchange(index: number, choice: ExchangeChoice | null): void {
    this.exchanges.update((exchanges) => ({ ...exchanges, [index]: choice }));
    this.isExchangeMissing.set(false);
  }

  protected async send(): Promise<void> {
    const { reason, resolution, note } = this.form.getRawValue();
    const isExchange = resolution === 'exchange';
    const lines = this.order().lines.flatMap(({ id }, index) => {
      const quantity = this.quantities()[index] ?? 0;
      const variantId = isExchange ? this.exchanges()[index]?.variantId : undefined;
      return quantity && id
        ? [
            {
              orderLineId: id,
              quantity,
              ...(variantId && { newProductVariantId: Number(variantId) }),
            },
          ]
        : [];
    });
    this.isEmpty.set(!lines.length);
    this.isExchangeMissing.set(
      isExchange && lines.some(({ newProductVariantId }) => !newProductVariantId),
    );
    this.form.markAllAsTouched();
    if (!lines.length || this.isExchangeMissing() || this.form.invalid) return;
    this.problem.set('');
    try {
      const details = { returnReasonId: Number(reason), resolution, note, lines };
      this.sent.emit(await this.customerOrder.requestReturn(this.order().id, details));
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
