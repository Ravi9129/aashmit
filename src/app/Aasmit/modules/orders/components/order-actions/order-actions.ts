import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { CourierService } from '@logistic/services/courier.service';
import { FailedDeliveryForm } from '@modules/failed-deliveries/components/failed-delivery-form/failed-delivery-form';
import { FormField } from '@shared/components/form-field/form-field';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { Order, OrderStatusId } from '../../models/order.model';
import { OrderService } from '../../services/order.service';

/** Buttons that move an order forward. Each area passes the steps it may do. */

@Component({
  selector: 'app-order-actions',
  imports: [DecimalPipe, FailedDeliveryForm, FormField, ReasonDialog],
  templateUrl: './order-actions.html',
  styleUrl: './order-actions.css',
})
export class OrderActions {
  private readonly orderService = inject(OrderService);
  protected readonly couriers = inject(CourierService).activeCouriers;

  readonly order = input.required<Order>();
  readonly allowedSteps = input.required<readonly OrderStatusId[]>();
  readonly mayCancel = input(false);

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly shipping = this.fb.group({
    courierName: ['', Validators.required],
    trackingNumber: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  protected readonly courierOptions = computed(() => [
    { value: '', label: 'Choose a courier' },
    ...this.couriers().map(({ name }) => ({ value: name, label: name })),
  ]);
  /** Told by the shopper at the door. Older orders have none. */
  protected readonly deliveryCode = this.fb.control('');
  protected readonly isCodeWrong = signal(false);
  protected readonly collectedAs = this.fb.control<'cash' | 'upi'>('cash');
  protected readonly collectOptions = [
    { value: 'cash', label: 'Cash' },
    { value: 'upi', label: 'UPI to Aasmit' },
  ];
  protected readonly amountToCollect = computed(() =>
    this.order().paymentMethod === 'cash-on-delivery'
      ? this.orderService.totals(this.order()).total
      : 0,
  );
  protected readonly isCancelling = signal(false);

  protected readonly next = computed(() => {
    const status = this.orderService.nextStatus(this.order());
    return status && this.allowedSteps().includes(status) ? status : undefined;
  });
  protected readonly canCancel = computed(
    () => this.mayCancel() && this.orderService.canCancel(this.order()),
  );
  protected readonly labels: Partial<Record<OrderStatusId, string>> = {
    confirmed: 'Confirm order',
    packed: 'Mark as packed',
    shipped: 'Hand to courier',
    'out-for-delivery': 'Mark as out for delivery',
    delivered: 'Mark as delivered',
  };

  protected advance(status: OrderStatusId): void {
    if (status === 'delivered') {
      const { deliveryCode } = this.order();
      this.isCodeWrong.set(!!deliveryCode && deliveryCode !== this.deliveryCode.value.trim());
      if (this.isCodeWrong()) return;
    }
    if (status === 'delivered') this.orderService.collect(this.order().id, this.collectedAs.value);
    if (status !== 'shipped') {
      this.orderService.advance(this.order().id, status);
      return;
    }
    this.shipping.markAllAsTouched();
    if (this.shipping.valid) {
      this.orderService.advance(this.order().id, status, this.shipping.getRawValue());
    }
  }

  protected cancel(reason: string): void {
    this.orderService.cancel(this.order().id, reason);
    this.isCancelling.set(false);
  }
}
