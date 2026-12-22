import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '@modules/orders/services/order.service';
import { CartService } from '@modules/products/services/cart.service';
import { WishlistService } from '@modules/products/services/wishlist.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
import { AccountLinks } from './sections/account-links/account-links';
import { AccountSummary } from './sections/account-summary/account-summary';
import { RecentOrders } from './sections/recent-orders/recent-orders';
import { SavedProducts } from './sections/saved-products/saved-products';

/** The shopper's own account. The product listing is in modules/products. */

@Component({
  selector: 'app-dashboard-page',
  imports: [AccountLinks, AccountSummary, PageHeader, RecentOrders, RouterLink, SavedProducts],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  private readonly orderService = inject(OrderService);
  private readonly sessionService = inject(SessionService);
  protected readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);

  protected readonly session = computed(() => this.sessionService.sessionOf('customer'));
  protected readonly customerId = this.sessionService.customerId;
  protected readonly orders = computed(() =>
    this.customerId() ? this.orderService.ordersByCustomer(this.customerId()) : [],
  );

  protected signOut(): void {
    this.sessionService.signOut('customer');
  }
}
