import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';
import { NotificationService } from '@modules/notifications/services/notification.service';
import { StoreService } from '@modules/stores/services/store.service';
import { ProductReviewService } from '@modules/reviews/services/product-review.service';
import { MembershipService } from '@modules/membership/services/membership.service';
import { RewardPointService } from '@modules/rewards/services/reward-point.service';
import { WalletService } from '@modules/wallet/services/wallet.service';
import { CustomerService } from '@users/services/customer.service';
import { rupees } from '@shared/utils/rupees';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { AuthService } from '@users/core/services/auth.service';
import { SessionService } from '@users/core/services/session.service';
import { AccountLink, AccountLinks } from './sections/account-links/account-links';
import { RecentOrders } from './sections/recent-orders/recent-orders';
import { SavedProducts } from './sections/saved-products/saved-products';

/** "2 orders", or the other words when there is nothing. */
const count = (amount: number, one: string, many: string, none: string) =>
  amount ? `${amount} ${amount === 1 ? one : many}` : none;

/** The shopper's own account. The product listing is in modules/products. */

@Component({
  selector: 'app-dashboard-page',
  imports: [AccountLinks, PageHeader, RecentOrders, RouterLink, SavedProducts],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  private readonly auth = inject(AuthService);
  private readonly sessionService = inject(SessionService);
  private readonly customer = inject(CustomerService);
  private readonly notification = inject(NotificationService);
  private readonly rewardPoint = inject(RewardPointService);
  private readonly membership = inject(MembershipService);
  private readonly wallet = inject(WalletService);
  private readonly productReview = inject(ProductReviewService);
  private readonly store = inject(StoreService);
  protected readonly wishlist = inject(WishlistService);

  protected readonly session = computed(() => this.sessionService.sessionOf('customer'));
  protected readonly customerId = this.sessionService.customerId;
  private readonly orderPage = inject(CustomerOrderService).list(() => ({ pageSize: 100 })).value;
  protected readonly orders = computed(() => this.orderPage().items);

  protected readonly links = computed<AccountLink[]>(() => {
    const onTheWay = this.orders().filter(
      ({ status }) => status !== 'delivered' && status !== 'cancelled',
    ).length;
    const money = this.wallet.wallet.value().balance;
    const points = this.rewardPoint.points.value().balance;
    const level = this.membership.membership.value()?.level;
    return [
      {
        icon: 'box',
        label: 'Orders',
        detail: onTheWay
          ? `${onTheWay} on the way`
          : count(this.orderPage().total, 'order', 'orders', 'No orders yet'),
        path: '/orders',
      },
      {
        icon: 'heart',
        label: 'Saved products',
        detail: count(this.wishlist.count(), 'product', 'products', 'Nothing saved'),
        path: '/dashboard',
        fragment: 'saved',
      },
      {
        icon: 'cash',
        label: 'Wallet',
        detail: money ? rupees(money) : 'Add a gift card',
        path: '/wallet',
      },
      {
        icon: 'users',
        label: 'Invite friends',
        detail: 'Money for both of you',
        path: '/invite',
      },
      {
        icon: 'gift',
        label: 'Reward points',
        detail: points ? `Worth ${rupees(points)}` : 'Earn on every order',
        path: '/rewards',
      },
      {
        icon: 'check',
        label: 'Membership',
        detail: level ? `${level.name} level` : 'Free for everyone',
        path: '/membership',
      },
      {
        icon: 'star',
        label: 'Your reviews',
        detail: count(
          this.productReview.mine.value().toReview.length,
          'to write',
          'to write',
          'Nothing to write',
        ),
        path: '/my-reviews',
      },
      {
        icon: 'bell',
        label: 'Notifications',
        detail: count(this.notification.unreadCount.value(), 'new', 'new', 'Nothing new'),
        path: '/notifications',
      },
      {
        icon: 'cash',
        label: 'Payments',
        detail: 'Payments and refunds',
        path: '/payments',
      },
      {
        icon: 'pin',
        label: 'Addresses',
        detail: count(
          this.customer.addresses.value().length,
          'address',
          'addresses',
          'Add an address',
        ),
        path: '/addresses',
      },
      {
        icon: 'store',
        label: 'Followed stores',
        detail: count(this.store.followed.value().length, 'store', 'stores', 'None yet'),
        path: '/followed-stores',
      },
      { icon: 'user', label: 'Your details', detail: 'Name, email and phone', path: '/profile' },
      {
        icon: 'settings',
        label: 'Security',
        detail: 'Password and your data',
        path: '/security',
      },
      { icon: 'chat', label: 'Support', detail: 'Ask our team', path: '/support' },
    ];
  });

  protected signOut(): void {
    void this.auth.signOut('customer');
  }
}
