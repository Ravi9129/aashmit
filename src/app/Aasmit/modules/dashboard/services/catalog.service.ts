import { computed, inject, Injectable } from '@angular/core';
import { ClothingService } from '@modules/clothing/services/clothing.service';
import { JewelleryService } from '@modules/jewellery/services/jewellery.service';
import { Category, Product } from '@shared/models/product.model';

/** The whole store: joins the products of every module. Add new modules here. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly clothing = inject(ClothingService);
  private readonly jewellery = inject(JewelleryService);

  readonly categories = computed<readonly Category[]>(() => [
    ...this.clothing.categories(),
    ...this.jewellery.categories(),
  ]);
  readonly products = computed<readonly Product[]>(() => [
    ...this.clothing.products(),
    ...this.jewellery.products(),
  ]);

  productById(id: string): Product | undefined {
    return this.products().find((product) => product.id === id);
  }

  productsByIds(ids: readonly string[]): Product[] {
    return ids.flatMap((id) => this.productById(id) ?? []);
  }

  productsByBadge(badge: string): Product[] {
    return this.products().filter((product) => product.badge === badge);
  }

  /** Biggest discount first. Products without a discount are left out. */
  topDeals(count: number): Product[] {
    const discount = ({ price, compareAtPrice }: Product) =>
      compareAtPrice ? 1 - price / compareAtPrice : 0;
    return this.products()
      .filter((product) => discount(product) > 0)
      .sort((a, b) => discount(b) - discount(a))
      .slice(0, count);
  }
}
