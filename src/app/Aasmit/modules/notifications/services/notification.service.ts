import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { CustomerNotification } from '../models/notification.model';

const PATH = '/customer/notifications';

/** News for the signed-in shopper. The API writes them. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly unreadCount = this.api.load<{ unreadCount: number }, number>(
    () => (this.customerId() ? `${PATH}/unread-count` : undefined),
    0,
    ({ unreadCount }) => unreadCount,
  );

  /** Newest first. */
  list(size: number): ApiData<Page<CustomerNotification>> {
    return this.api.load<Page<CustomerNotification>>(
      () => (this.customerId() ? { path: PATH, query: { pageSize: size } } : undefined),
      { items: [], total: 0 },
    );
  }

  async markRead(): Promise<void> {
    await this.api.send(this.api.post(`${PATH}/read`));
    this.unreadCount.set(0);
  }
}
