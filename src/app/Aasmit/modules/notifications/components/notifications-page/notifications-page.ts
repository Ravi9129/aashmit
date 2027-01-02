import { DatePipe } from '@angular/common';
import { Component, effect, inject, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomerAlertService } from '@modules/products/catalog/services/customer-alert.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { NotificationService } from '../../services/notification.service';

const PAGE_SIZE = 50;

/** News of the shopper and the stock alerts that still wait. Opening the page marks news as read. */
@Component({
  selector: 'app-notifications-page',
  imports: [DatePipe, EmptyState, PageHeader, RouterLink],
  templateUrl: './notifications-page.html',
  styleUrl: './notifications-page.css',
})
export class NotificationsPage {
  private readonly notification = inject(NotificationService);
  protected readonly customerAlert = inject(CustomerAlertService);

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly list = this.notification.list(PAGE_SIZE);

  constructor() {
    effect(() => {
      const hasNews = this.list.value().items.some(({ isRead }) => !isRead);
      // When this fails, they are still new on the next visit.
      if (hasNews) untracked(() => void this.notification.markRead().catch(() => undefined));
    });
  }
}
