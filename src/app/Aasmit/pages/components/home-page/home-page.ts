import { CollectionList } from '@modules/products/collections/components/collection-list/collection-list';
import { StoreCollectionService } from '@modules/products/collections/services/store-collection.service';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { Component, computed, inject, Signal } from '@angular/core';
import { ApiQuery } from '@shared/api/utils/api-params';
import { Product } from '@shared/models/product.model';
import { ProductCarousel } from '@modules/products/product-cards/components/product-carousel/product-carousel';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { RecentlyViewedService } from '@modules/products/catalog/services/recently-viewed.service';
import { HomeContentService } from '../../services/home-content.service';
import { CategoryStrip } from './sections/category-strip/category-strip';
import { ExploreProducts } from './sections/explore-products/explore-products';
import { FullLookBanner } from './sections/full-look-banner/full-look-banner';
import { HeroBanner } from './sections/hero-banner/hero-banner';
import { MoodCollections } from './sections/mood-collections/mood-collections';
import { OfferCards } from './sections/offer-cards/offer-cards';
import { ShopPanels } from './sections/shop-panels/shop-panels';

/** Reads the data and hands it to the sections, which only display it. */
@Component({
  selector: 'app-home-page',
  imports: [
    CollectionList,
    SectionHeading,
    CategoryStrip,
    ExploreProducts,
    FullLookBanner,
    HeroBanner,
    MoodCollections,
    OfferCards,
    ProductCarousel,
    ShopPanels,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly collections = inject(StoreCollectionService).collections.value;
  protected readonly content = inject(HomeContentService);
  protected readonly catalog = inject(CatalogService);
  protected readonly viewed = inject(RecentlyViewedService).products;
  protected readonly timedDeals = this.products({ dealsOnly: true, sort: 'deal-end' });
  protected readonly deals = this.products({ discountOnly: true, sort: 'discount' });
  protected readonly bestRated = this.products({ minimumRating: 4, sort: 'rating' });

  private products(query: ApiQuery): Signal<Product[]> {
    const list = this.catalog.list(() => ({ ...query, pageSize: 10 }));
    return computed(() => list.value().items);
  }
}
