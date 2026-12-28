import { Component, computed, inject } from '@angular/core';
import { ProductCarousel } from '@modules/products/components/product-carousel/product-carousel';
import { CatalogService } from '@modules/products/services/catalog.service';
import { RecentlyViewedService } from '@modules/products/services/recently-viewed.service';
import { PageContentService } from '@pages/services/page-content.service';
import { CategoryStrip } from './sections/category-strip/category-strip';
import { CustomerReviews } from './sections/customer-reviews/customer-reviews';
import { ExploreProducts } from './sections/explore-products/explore-products';
import { FullLookBanner } from './sections/full-look-banner/full-look-banner';
import { HeroBanner } from './sections/hero-banner/hero-banner';
import { MoodCollections } from './sections/mood-collections/mood-collections';
import { OfferCards } from './sections/offer-cards/offer-cards';
import { ShopPanels } from './sections/shop-panels/shop-panels';
import { TrustStrip } from './sections/trust-strip/trust-strip';

/** Reads the data and hands it to the sections, which only display it. */
@Component({
  selector: 'app-home-page',
  imports: [
    CategoryStrip,
    CustomerReviews,
    ExploreProducts,
    FullLookBanner,
    HeroBanner,
    MoodCollections,
    OfferCards,
    ProductCarousel,
    ShopPanels,
    TrustStrip,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly content = inject(PageContentService);
  protected readonly catalog = inject(CatalogService);

  protected readonly viewed = inject(RecentlyViewedService).products;
  protected readonly timedDeals = computed(() => this.catalog.timedDeals());
  protected readonly deals = computed(() => this.catalog.topDeals(10));
  protected readonly newArrivals = computed(() => this.catalog.productsByBadge('New'));
  protected readonly bestsellers = computed(() => this.catalog.productsByBadge('Bestseller'));
  protected readonly fullLookProducts = computed(() =>
    this.catalog.productsByIds(this.content.fullLook().productIds),
  );
}
