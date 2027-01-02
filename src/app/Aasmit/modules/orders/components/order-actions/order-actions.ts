import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { CourierService } from '@logistic/services/courier.service';
import { FailedDeliveryForm } from '@modules/failed-deliveries/components/failed-delivery-form/failed-delivery-form';
import { FormField } from '@shared/components/form-field/form-field';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { OrderStatusId } from '../../models/order.model';
import { OrderStep, TeamOrder } from '../../models/team-order.model';
import { TeamScope } from '../../models/team-scope.model';
import { TeamOrderService } from '../../services/team-order.service';

@Component({
  selector: 'app-order-actions',
  imports: [DecimalPipe, FailedDeliveryForm, FormField, ReasonDialog],
  templateUrl: './order-actions.html',
  styleUrl: './order-actions.css',
})
export class OrderActions {
  private readonly teamOrder = inject(TeamOrderService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly order = input.required<TeamOrder>();
  readonly scope = input.required<TeamScope>();
  readonly mayCancel = input(false);
  /** The order after a step. */
  readonly changed = output<TeamOrder>();

  protected readonly action = new ApiAction();
  protected readonly next = computed(() => this.order().nextStatus);
  private readonly couriers = inject(CourierService).list(() =>
    this.next() === 'shipped' ? this.scope() : undefined,
  );
  protected readonly courierOptions = computed(() => [
    { value: '', label: 'Choose a courier' },
    ...this.couriers
      .value()
      .filter(({ isActive }) => isActive)
      .map(({ courierId, name }) => ({ value: `${courierId}`, label: name })),
  ]);
  protected readonly shipping = this.fb.group({
    courierId: ['', Validators.required],
    trackingNumber: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  /** Told by the shopper at the door. The API checks it. */
  protected readonly deliveryCode = this.fb.control('', Validators.required);
  protected readonly collectedAs = this.fb.control<'cash' | 'upi'>('cash');
  protected readonly collectOptions = [
    { value: 'cash', label: 'Cash' },
    { value: 'upi', label: 'UPI to Aasmit' },
  ];
  protected readonly isCancelling = signal(false);
  protected readonly labels: Partial<Record<OrderStatusId, string>> = {
    confirmed: 'Confirm order',
    packed: 'Mark as packed',
    shipped: 'Hand to courier',
    'out-for-delivery': 'Mark as out for delivery',
    delivered: 'Mark as delivered',
  };

  protected async advance(status: OrderStatusId): Promise<void> {
    const step = this.stepTo(status);
    if (step) {
      await this.save(() => this.teamOrder.move(this.scope(), this.order().order.id, step));
    }
  }

  protected async cancel(reason: string): Promise<void> {
    await this.save(() => this.teamOrder.cancel(this.scope(), this.order().order.id, reason));
    this.isCancelling.set(false);
  }

  protected async saveFailedTry(failedTryReasonId: number): Promise<void> {
    await this.save(() =>
      this.teamOrder.saveFailedTry(this.scope(), this.order().order.id, failedTryReasonId),
    );
  }

  /** Undefined while something is missing in the form of this step. */
  private stepTo(status: OrderStatusId): OrderStep | undefined {
    if (status === 'shipped') {
      this.shipping.markAllAsTouched();
      if (this.shipping.invalid) return undefined;
      const { courierId, trackingNumber } = this.shipping.getRawValue();
      return { status, courierId: Number(courierId), trackingNumber: trackingNumber.trim() };
    }
    if (status === 'delivered') {
      this.deliveryCode.markAsTouched();
      if (this.deliveryCode.invalid) return undefined;
      return {
        status,
        deliveryCode: this.deliveryCode.value.trim(),
        ...(this.order().toCollect && { collectedAs: this.collectedAs.value }),
      };
    }
    return { status };
  }

  private async save(work: () => Promise<TeamOrder>): Promise<void> {
    await this.action.run(async () => this.changed.emit(await work()));
  }
}
