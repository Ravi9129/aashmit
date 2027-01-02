import { inject, Injectable, signal } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { SessionService } from '@users/core/services/session.service';
import { Observable } from 'rxjs';
import { BagAnswer } from '../models/bag-answer.model';
import { StoredCartLine } from '../models/cart-item.model';

const PATH = '/customer/bag';

const toLines = (items: BagAnswer['items']): StoredCartLine[] =>
  items.map(({ variant, quantity }) => ({
    productId: variant.slug,
    variantId: `${variant.productVariantId}`,
    quantity,
  }));

export interface CustomerBag {
  lines: StoredCartLine[];
  savedLines: StoredCartLine[];
}

const toBag = ({ items, savedItems }: BagAnswer): CustomerBag => ({
  lines: toLines(items),
  savedLines: toLines(savedItems),
});

/** The bag of a signed-in shopper. It lives in the API, so it is the same on every device. */
@Injectable({ providedIn: 'root' })
export class CustomerBagService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly bag = this.api.load<BagAnswer, CustomerBag>(
    () => (this.customerId() ? PATH : undefined),
    { lines: [], savedLines: [] },
    toBag,
  );
  readonly problem = signal('');

  add(variantId: string, quantity: number): Promise<boolean> {
    return this.run(this.api.post(PATH, { productVariantId: Number(variantId), quantity }));
  }

  setQuantity(variantId: string, quantity: number): Promise<boolean> {
    return this.run(
      quantity < 1
        ? this.api.delete(`${PATH}/${variantId}`)
        : this.api.put(`${PATH}/${variantId}`, { quantity }),
    );
  }

  /** Puts the bag of this browser into the bag of the account. */
  merge(lines: readonly StoredCartLine[]): Promise<boolean> {
    const items = lines
      .map(({ variantId, quantity }) => ({ productVariantId: Number(variantId), quantity }))
      .filter(({ productVariantId }) => Number.isInteger(productVariantId));
    return items.length
      ? this.run(this.api.post(`${PATH}/merge`, { items }))
      : Promise.resolve(true);
  }

  saveForLater(variantId: string): Promise<boolean> {
    return this.run(this.api.post(`${PATH}/${variantId}/save-for-later`));
  }

  moveToBag(variantId: string): Promise<boolean> {
    return this.run(this.api.post(`${PATH}/${variantId}/move-to-bag`));
  }

  private async run(request: Observable<BagAnswer>): Promise<boolean> {
    this.problem.set('');
    try {
      this.bag.set(toBag(await this.api.send(request)));
      return true;
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
      this.bag.reload();
      return false;
    }
  }
}
