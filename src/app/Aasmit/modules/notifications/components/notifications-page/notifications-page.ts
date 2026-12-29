import { DatePipe } from '@angular/common';
import { afterNextRender, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StockAlertService } from '@modules/products/catalog/services/stock-alert.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
import { NotificationService } from '../../services/notification.service';

/** All news of the shopper. Opening the page marks them as read. */
@Component({
  selector: 'app-notifications-page',
  imports: [DatePipe, EmptyState, PageHeader, RouterLink],
  templateUrl: './notifications-page.html',
  styleUrl: './notifications-page.css',
})
export class NotificationsPage {
  private readonly notification = inject(NotificationService);
  private readonly stockAlert = inject(StockAlertService);
  private readonly customerId = inject(SessionService).customerId;

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly items = computed(() => this.notification.notificationsFor(this.customerId()));

  constructor() {
    afterNextRender(() => this.notification.markRead(this.customerId()));
  }

  protected remove(stockAlertId: string): void {
    this.stockAlert.remove(stockAlertId);
  }
}
