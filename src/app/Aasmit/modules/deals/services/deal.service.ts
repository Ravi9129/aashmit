import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamProduct } from '@modules/products/catalog/models/team-product.model';

/** Limited-time prices. The API starts and ends them on time. */
@Injectable({ providedIn: 'root' })
export class DealService {
  private readonly api = inject(ApiClient);

  /** Deals of every seller. */
  deals(isWanted: () => boolean): ApiData<Page<TeamProduct>> {
    return this.api.loadAll(() => (isWanted() ? { path: '/master/deals' } : undefined));
  }

  async start(productId: number, price: number, endsAt: string): Promise<void> {
    await this.api.send(this.api.put(`/seller/products/${productId}/deal`, { price, endsAt }));
  }

  async stop(scope: 'own' | 'all', productId: number): Promise<void> {
    await this.api.send(
      this.api.delete(
        scope === 'own' ? `/seller/products/${productId}/deal` : `/master/deals/${productId}`,
      ),
    );
  }
}
