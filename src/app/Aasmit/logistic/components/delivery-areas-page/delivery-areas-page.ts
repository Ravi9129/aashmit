import { Component, computed, inject, input } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { DeliveryArea } from '@modules/delivery/models/delivery-area.model';
import { DeliveryAreaService } from '@modules/delivery/services/delivery-area.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';

/** Delivery days for each part of the country. */
@Component({
  selector: 'app-delivery-areas-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './delivery-areas-page.html',
  styleUrl: './delivery-areas-page.css',
})
export class DeliveryAreasPage {
  private readonly deliveryArea = inject(DeliveryAreaService);

  /** The master team has the same page. From the route. */
  readonly scope = input<'delivery' | 'all'>('delivery');
  private readonly path = computed(() =>
    this.scope() === 'all' ? '/master/areas' : '/logistic/areas',
  );
  protected readonly areas = this.deliveryArea.list(this.path);
  protected readonly action = new ApiAction();
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    pinPrefix: ['', [Validators.required, Validators.pattern(/^[1-9]\d{0,5}$/)]],
    days: [3, [Validators.required, Validators.min(0), Validators.max(60)]],
  });

  protected describe({ pinPrefix, days }: DeliveryArea): string {
    const place = pinPrefix ? `PIN codes starting with ${pinPrefix}` : 'Every other PIN code';
    return `${place}, ${days} ${days === 1 ? 'day' : 'days'} after packing`;
  }

  protected async save(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const details = this.form.getRawValue();
    const isSaved = await this.action.run(() =>
      this.deliveryArea.save(this.path(), this.areas.value(), details),
    );
    if (isSaved) this.form.reset();
    this.areas.reload();
  }

  protected async setActive(area: DeliveryArea, isActive: boolean): Promise<void> {
    await this.action.run(() => this.deliveryArea.change(this.path(), { ...area, isActive }));
    this.areas.reload();
  }
}
