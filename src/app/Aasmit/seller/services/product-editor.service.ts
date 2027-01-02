import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamProduct } from '@modules/products/catalog/models/team-product.model';
import { ProductChoices } from '../models/product-choices.model';
import { ProductDraft } from '../models/product-draft.model';
import { toProductDetails, toProductDraft } from '../utils/product-draft';

const PATH = '/seller/products';

/** Adds and changes the products of the signed-in seller. */
@Injectable({ providedIn: 'root' })
export class ProductEditorService {
  private readonly api = inject(ApiClient);

  choices(): ApiData<ProductChoices> {
    return this.api.load<ProductChoices>(() => `${PATH}/choices`, { categories: [], brands: [] });
  }

  async add(draft: ProductDraft): Promise<void> {
    await this.api.send(this.api.post(PATH, toProductDetails(draft)));
  }

  async change({ productId, badge }: TeamProduct, draft: ProductDraft): Promise<void> {
    await this.api.send(this.api.put(`${PATH}/${productId}`, toProductDetails(draft, badge)));
  }

  /** A hidden product goes on sale again, or back to the master team for approval. */
  saveAgain(product: TeamProduct): Promise<void> {
    return this.change(product, toProductDraft(product));
  }

  /** All or none of them. */
  async upload(drafts: readonly ProductDraft[]): Promise<void> {
    const products = drafts.map((draft) => toProductDetails(draft));
    await this.api.send(this.api.post(`${PATH}/upload`, products));
  }
}
