import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageContentService } from '@pages/services/page-content.service';
import { CartService } from '@modules/dashboard/services/cart.service';
import { WishlistService } from '@modules/dashboard/services/wishlist.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { AccountSummary } from './sections/account-summary/account-summary';
import { RecentOrders } from './sections/recent-orders/recent-orders';
import { SavedProducts } from './sections/saved-products/saved-products';

/** The shopper's own account. The product listing is in modules/dashboard. */
@Component({
  selector: 'app-dashboard-page',
  imports: [AccountSummary, PageHeader, RecentOrders, RouterLink, SavedProducts],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  protected readonly account = inject(PageContentService).account;
  protected readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);
}
