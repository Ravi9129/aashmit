import { Component, computed, inject } from '@angular/core';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { QuantityOfferList } from '@modules/quantity-offers/components/quantity-offer-list/quantity-offer-list';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { StoreOfferService } from '../../services/store-offer.service';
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

  protected readonly coupons = inject(StoreOfferService).coupons;
  private readonly deals = this.catalog.list(() => ({
    dealsOnly: true,
    sort: 'deal-end',
    pageSize: 24,
  }));
  private readonly savings = this.catalog.list(() => ({
    discountOnly: true,
    sort: 'discount',
    pageSize: 24,
  }));
  protected readonly timedDeals = computed(() => this.deals.value().items);
  protected readonly discounted = computed(() => this.savings.value().items);
}
