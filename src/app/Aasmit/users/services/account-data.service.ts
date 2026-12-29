import { inject, Injectable } from '@angular/core';
import { OrderService } from '@modules/orders/services/order.service';
import { SupportTicketService } from '@modules/support/services/support-ticket.service';
import { TEST_USERS } from '../core/data/test-users.data';
import { SessionService } from '../core/services/session.service';
import { TestUserService } from '../core/services/test-user.service';
import { CustomerService } from './customer.service';

/** Everything the store keeps about a shopper: download it, or close the account. */
@Injectable({ providedIn: 'root' })
export class AccountDataService {
  private readonly customer = inject(CustomerService);
  private readonly order = inject(OrderService);
  private readonly testUser = inject(TestUserService);
  private readonly ticket = inject(SupportTicketService);
  private readonly session = inject(SessionService);

  /** The data as readable text. The password is never part of it. */
  export(customerId: string): string {
    const session = this.session.sessionOf('customer');
    return JSON.stringify(
      {
        account: { name: session?.name, email: this.accountOf(customerId)?.email },
        profile: this.customer.profile(customerId),
        addresses: this.customer.addresses(customerId),
        orders: this.order.ordersByCustomer(customerId),
        supportMessages: this.ticket.ticketsOf(session),
      },
      null,
      2,
    );
  }

  /** Returns why the account cannot be closed now, or null when it is closed. */
  close(customerId: string): string | null {
    if (TEST_USERS.some(({ accountId }) => accountId === customerId)) {
      return 'This is a sample account for testing, so it cannot be closed.';
    }
    const isOpen = this.order
      .ordersByCustomer(customerId)
      .some(({ status }) => status !== 'delivered' && status !== 'cancelled');
    if (isOpen) return 'Wait until your orders are delivered, or cancel them first.';
    this.customer.removeAll(customerId);
    const account = this.accountOf(customerId);
    if (account) this.testUser.remove(account.id);
    this.session.signOut('customer');
    return null;
  }

  accountOf(customerId: string) {
    return this.testUser
      .users()
      .find(({ role, accountId }) => role === 'customer' && accountId === customerId);
  }
}
