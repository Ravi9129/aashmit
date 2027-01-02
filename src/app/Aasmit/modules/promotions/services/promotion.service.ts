import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { PromotionStatus, TeamProduct } from '@modules/products/catalog/models/team-product.model';

/** Sponsored products. The master team decides, and the API puts them first. */
@Injectable({ providedIn: 'root' })
export class PromotionService {
  private readonly api = inject(ApiClient);

  /** Promoted products of every seller. */
  promotions(isWanted: () => boolean): ApiData<Page<TeamProduct>> {
    return this.api.loadAll(() => (isWanted() ? { path: '/master/promotions' } : undefined));
  }

  /** The master team approves it first. */
  async request(productId: number): Promise<void> {
    await this.api.send(this.api.put(`/seller/products/${productId}/promotion`));
  }

  async stop(productId: number): Promise<void> {
    await this.api.send(this.api.delete(`/seller/products/${productId}/promotion`));
  }

  async setStatus(productId: number, status: PromotionStatus): Promise<void> {
    await this.api.send(this.api.put(`/master/promotions/${productId}/status`, { status }));
  }
}
