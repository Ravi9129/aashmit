import { Component, computed, inject } from '@angular/core';
import { CouponService } from '@master/services/coupon.service';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { QuantityOfferList } from '@modules/quantity-offers/components/quantity-offer-list/quantity-offer-list';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { BudgetLinks } from '../budget-links/budget-links';
import { CouponCard } from '../coupon-card/coupon-card';

/** Every way to save, on one page. */
@Component({
  selector: 'app-offers-page',
  imports: [BudgetLinks, CouponCard, PageHeader, ProductGrid, QuantityOfferList, SectionHeading],
  templateUrl: './offers-page.html',
  styleUrl: './offers-page.css',
})
export class OffersPage {
  private readonly catalog = inject(CatalogService);
  private readonly coupon = inject(CouponService);
  /** Only coupons that work for something in the store now. */
  protected readonly coupons = computed(() =>
    this.coupon
      .availableCoupons()
      .filter((item) =>
        this.catalog.products().some((product) => this.coupon.covers(item, product)),
      ),
  );
  protected readonly timedDeals = computed(() => this.catalog.timedDeals());
  protected readonly discounted = computed(() => this.catalog.topDeals(24));
}
