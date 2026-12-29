import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { BrandService } from '@modules/brands/services/brand.service';
import { DealService } from '@modules/deals/services/deal.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { OWN_BRAND_ID, OWN_SELLER_ID } from '@shared/data/own-store.data';
import { Category, Product } from '@shared/models/product.model';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { ListedProductService } from './listed-product.service';

/** What shoppers can see: live products that the master settings, category, brand and seller allow. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly category = inject(CategoryService);
  private readonly listed = inject(ListedProductService);
  private readonly brand = inject(BrandService);
  private readonly seller = inject(SellerAccountService);
  private readonly deal = inject(DealService);
  private readonly settings = inject(MarketplaceSettingsService).settings;

  /** Every category that is on, for the teams. */
  readonly categories = this.category.categories;
  /** Only categories with something to buy, for shoppers. */
  readonly filledCategories = computed<readonly Category[]>(() => {
    const used = new Set(this.products().map(({ categorySlug }) => categorySlug));
    return this.categories().filter(({ slug }) => used.has(slug));
  });

  readonly products = computed<readonly Product[]>(() => {
    const { otherBrandsAllowed, sellersAllowed } = this.settings();
    const brandIds = new Set(
      this.brand
        .brands()
        .filter(({ id, isActive }) => isActive && (otherBrandsAllowed || id === OWN_BRAND_ID))
        .map(({ id }) => id),
    );
    const sellerIds = new Set(
      this.seller
        .sellers()
        .filter(
          ({ id, status, isAway }) =>
            status === 'approved' && !isAway && (sellersAllowed || id === OWN_SELLER_ID),
        )
        .map(({ id }) => id),
    );
    const categorySlugs = new Set(this.categories().map(({ slug }) => slug));
    const deals = new Map(this.deal.activeDeals().map((deal) => [deal.id, deal]));
    return this.listed
      .products()
      .filter(
        (product) =>
          product.status === 'live' &&
          categorySlugs.has(product.categorySlug) &&
          brandIds.has(product.brandId) &&
          sellerIds.has(product.sellerId),
      )
      .map((product) => {
        const deal = deals.get(product.id);
        return deal && deal.price < product.price
          ? {
              ...product,
              price: deal.price,
              compareAtPrice: product.compareAtPrice ?? product.price,
              dealEndsOn: deal.endsOn,
            }
          : product;
      });
  });

  productById(id: string): Product | undefined {
    return this.products().find((product) => product.id === id);
  }

  productsByIds(ids: readonly string[]): Product[] {
    return ids.flatMap((id) => this.productById(id) ?? []);
  }

  productsByBadge(badge: string): Product[] {
    return this.products().filter((product) => product.badge === badge);
  }

  productsByDepartment(department: string): Product[] {
    return this.products().filter((product) => product.department === department);
  }

  productsByBrand(brandId: string): Product[] {
    return this.products().filter((product) => product.brandId === brandId);
  }

  /** Others from the same category first, then the rest of the department. */
  relatedProducts(product: Product, count: number): Product[] {
    const others = this.productsByDepartment(product.department).filter(
      ({ id }) => id !== product.id,
    );
    const isSame = ({ categorySlug }: Product) => categorySlug === product.categorySlug;
    return [...others.filter(isSame), ...others.filter((other) => !isSame(other))].slice(0, count);
  }

  /** Limited-time deals, the one that ends first at the start. */
  timedDeals(): Product[] {
    return this.products()
      .filter(({ dealEndsOn }) => dealEndsOn)
      .sort((a, b) => a.dealEndsOn!.localeCompare(b.dealEndsOn!));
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
