import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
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
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly areas = this.deliveryArea.areas;
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    pinPrefix: ['', [Validators.required, Validators.pattern(/^[1-9]\d{0,5}$/)]],
    days: [3, [Validators.required, Validators.min(0), Validators.max(60)]],
  });

  protected describe({ pinPrefix, days }: DeliveryArea): string {
    const place = pinPrefix ? `PIN codes starting with ${pinPrefix}` : 'Every other PIN code';
    return `${place}, ${days} ${days === 1 ? 'day' : 'days'} after packing`;
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, pinPrefix, days } = this.form.getRawValue();
    this.deliveryArea.save(name.trim(), pinPrefix, days);
    this.form.reset();
  }

  protected setActive(id: string, isActive: boolean): void {
    this.deliveryArea.setActive(id, isActive);
  }
}
