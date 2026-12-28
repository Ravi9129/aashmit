import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderStatus } from '@modules/orders/components/order-status/order-status';
import { OrderTimeline } from '@modules/orders/components/order-timeline/order-timeline';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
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
  private readonly asked = signal<{ orderId: string; phone: string } | null>(null);
  protected readonly order = computed(() => {
    const asked = this.asked();
    return asked && this.lookup.find(asked.orderId, asked.phone);
  });
  protected readonly isMissing = computed(() => !!this.asked() && !this.order());

  protected track(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.asked.set(this.form.getRawValue());
  }
}
