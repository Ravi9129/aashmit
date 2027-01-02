import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderStatus } from '@modules/orders/components/order-status/order-status';
import { OrderTimeline } from '@modules/orders/components/order-timeline/order-timeline';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { TrackedOrder } from '../../models/tracked-order.model';
import { OrderLookupService } from '../../services/order-lookup.service';

/** Tracking for everyone who has the order number and phone, also without an account. */
@Component({
  selector: 'app-track-order-page',
  imports: [
    DatePipe,
    FormField,
    OrderStatus,
    OrderTimeline,
    PageHeader,
    ReactiveFormsModule,
    RouterLink,
  ],
  templateUrl: './track-order-page.html',
  styleUrl: './track-order-page.css',
})
export class TrackOrderPage {
  private readonly lookup = inject(OrderLookupService);
  protected readonly form = inject(NonNullableFormBuilder).group({
    orderId: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^(\D*\d){10,12}\D*$/)]],
  });
  protected readonly order = signal<TrackedOrder | null>(null);
  protected readonly problem = signal('');

  protected async track(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { orderId, phone } = this.form.getRawValue();
    this.order.set(null);
    this.problem.set('');
    try {
      this.order.set(await this.lookup.find(orderId, phone));
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
