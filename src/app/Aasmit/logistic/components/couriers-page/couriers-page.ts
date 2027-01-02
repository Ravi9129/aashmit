import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { Courier } from '../../models/courier.model';
import { CourierService } from '../../services/courier.service';

@Component({
  selector: 'app-couriers-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './couriers-page.html',
  styleUrl: './couriers-page.css',
})
export class CouriersPage {
  private readonly courier = inject(CourierService);

  protected readonly couriers = this.courier.list();
  protected readonly action = new ApiAction();
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', Validators.pattern(/^[6-9]\d{9}$/)],
  });

  protected async add(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, phone } = this.form.getRawValue();
    if (await this.action.run(() => this.courier.add(name.trim(), phone))) this.form.reset();
    this.couriers.reload();
  }

  protected async setActive(courier: Courier, isActive: boolean): Promise<void> {
    await this.action.run(() => this.courier.setActive(courier, isActive));
    this.couriers.reload();
  }
}
