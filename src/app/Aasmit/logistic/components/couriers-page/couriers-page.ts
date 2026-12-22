import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { CourierService } from '../../services/courier.service';

/** Courier companies offered when an order is shipped. */

@Component({
  selector: 'app-couriers-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './couriers-page.html',
  styleUrl: './couriers-page.css',
})
export class CouriersPage {
  private readonly courier = inject(CourierService);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly couriers = this.courier.couriers;
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', Validators.pattern(/^[6-9]\d{9}$/)],
  });

  protected add(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, phone } = this.form.getRawValue();
    this.courier.add(name.trim(), phone);
    this.form.reset();
  }

  protected setActive(id: string, isActive: boolean): void {
    this.courier.setActive(id, isActive);
  }
}
