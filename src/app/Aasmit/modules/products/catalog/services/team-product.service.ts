import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { ListingStatus, TeamProduct } from '../models/team-product.model';

const OWN = '/seller/products';

/** Products of the signed-in seller, or of every seller for the master team. */
@Injectable({ providedIn: 'root' })
export class TeamProductService {
  private readonly api = inject(ApiClient);

  ownPage(query: () => ApiQuery): ApiData<Page<TeamProduct>> {
    return this.page(() => OWN, query);
  }

  masterPage(query: () => ApiQuery): ApiData<Page<TeamProduct>> {
    return this.page(() => '/master/products', query);
  }

  /** Every product of the signed-in seller, as long as the page wants them. */
  own(
    query: () => ApiQuery = () => ({}),
    isWanted: () => boolean = () => true,
  ): ApiData<Page<TeamProduct>> {
    return this.api.loadAll(() => (isWanted() ? { path: OWN, query: query() } : undefined));
  }

  /** One product of the signed-in seller. Nothing is loaded without a number. */
  product(productId: () => string | undefined): ApiData<TeamProduct | null> {
    return this.api.load<TeamProduct | null>(
      () => (productId() ? `${OWN}/${encodeURIComponent(productId()!)}` : undefined),
      null,
    );
  }

  async hide(productId: number): Promise<void> {
    await this.api.send(this.api.post(`${OWN}/${productId}/hide`));
  }

  async setStock(productVariantId: number, stock: number): Promise<void> {
    await this.api.send(this.api.put(`/seller/variants/${productVariantId}/stock`, { stock }));
  }

  /** Approves, rejects, hides or shows a product. Only for the master team. */
  async setStatus(productId: number, status: ListingStatus, reason = ''): Promise<void> {
    await this.api.send(this.api.put(`/master/products/${productId}/status`, { status, reason }));
  }

  private page(path: () => string, query: () => ApiQuery): ApiData<Page<TeamProduct>> {
    return this.api.load<Page<TeamProduct>>(() => ({ path: path(), query: query() }), {
      items: [],
      total: 0,
    });
  }
}
