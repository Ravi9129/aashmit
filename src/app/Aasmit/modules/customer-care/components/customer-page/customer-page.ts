import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { MasterAccessService } from '@master/core/services/master-access.service';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { CustomerCareService } from '../../services/customer-care.service';
import { CustomerNotes } from '../customer-notes/customer-notes';

/** One shopper with orders, messages and notes. For the master team. */
@Component({
  selector: 'app-customer-page',
  imports: [
    ConsolePage,
    CustomerNotes,
    DecimalPipe,
    EmptyState,
    OrderTable,
    RouterLink,
    ToggleField,
  ],
  templateUrl: './customer-page.html',
  styleUrl: './customer-page.css',
})
export class CustomerPage {
  private readonly customerCare = inject(CustomerCareService);

  /** From the address. */
  readonly customerId = input.required<string>();
  protected readonly canSeeOrders = inject(MasterAccessService).canOpen('/master/orders');
  protected readonly customer = this.customerCare.customer(this.customerId);
  protected readonly values = this.customerCare.values(() => ({ customerId: this.customerId() }));
  protected readonly value = computed(() => this.values.value().items.at(0));
  /** Found with the phone number of the last order. */
  protected readonly orders = inject(TeamOrderService).orders(
    () => 'all',
    () => {
      const phone = this.value()?.phone;
      return this.canSeeOrders && phone ? { words: phone, pageSize: 24 } : undefined;
    },
  );
  protected readonly action = new ApiAction();

  protected async addNote(text: string): Promise<void> {
    await this.action.run(async () =>
      this.customer.set(await this.customerCare.addNote(this.customerId(), text)),
    );
  }

  protected async setCashOnDelivery(isAllowed: boolean): Promise<void> {
    await this.action.run(() => this.customerCare.setCashOnDelivery(this.customerId(), isAllowed));
    this.customer.reload();
  }
}
