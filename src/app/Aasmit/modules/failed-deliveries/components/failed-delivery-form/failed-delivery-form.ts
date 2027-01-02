import { Component, computed, inject, input, output } from '@angular/core';
import { MAX_DELIVERY_TRIES, Order } from '@modules/orders/models/order.model';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { FailedTryReasonService } from '../../services/failed-try-reason.service';

/** The delivery team says why a parcel could not be handed over. */
@Component({
  selector: 'app-failed-delivery-form',
  templateUrl: './failed-delivery-form.html',
  styleUrl: './failed-delivery-form.css',
})
export class FailedDeliveryForm {
  readonly order = input.required<Order>();
  readonly scope = input.required<TeamScope>();
  /** Number of the chosen reason. */
  readonly saved = output<number>();

  protected readonly reasons = inject(FailedTryReasonService).list(this.scope);
  protected readonly triesLeft = computed(
    () => MAX_DELIVERY_TRIES - (this.order().failedDeliveries?.length ?? 0),
  );

  protected save(reason: string): void {
    if (reason) this.saved.emit(Number(reason));
  }
}
