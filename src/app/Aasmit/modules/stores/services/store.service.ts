import { inject, Injectable, signal } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { SessionService } from '@users/core/services/session.service';
import { Store } from '../models/store.model';

const FOLLOWED_PATH = '/customer/followed-stores';

/** Stores that shoppers can open and follow. */
@Injectable({ providedIn: 'root' })
export class StoreService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly followed = this.api.load<Store[]>(
    () => (this.customerId() ? FOLLOWED_PATH : undefined),
    [],
  );
  readonly problem = signal('');

  store(slug: () => string): ApiData<Store | null> {
    return this.api.load<Store, Store | null>(
      () => `/store/stores/${encodeURIComponent(slug())}`,
      null,
    );
  }

  followerCount(slug: () => string): ApiData<number> {
    return this.api.load<{ followerCount: number }, number>(
      () => `/store/stores/${encodeURIComponent(slug())}/followers`,
      0,
      ({ followerCount }) => followerCount,
    );
  }

  isFollowing(sellerId: number): boolean {
    return this.followed.value().some((store) => store.sellerId === sellerId);
  }

  async toggleFollow(sellerId: number): Promise<void> {
    const path = `${FOLLOWED_PATH}/${sellerId}`;
    this.problem.set('');
    try {
      await this.api.send(this.isFollowing(sellerId) ? this.api.delete(path) : this.api.put(path));
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
    this.followed.reload();
  }
}
