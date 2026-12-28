import {
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  linkedSignal,
  untracked,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { DeliveryCheck } from '@modules/delivery/components/delivery-check/delivery-check';
import { PriceAlertButton } from '@modules/price-alerts/components/price-alert-button/price-alert-button';
import { QuantityOfferList } from '@modules/quantity-offers/components/quantity-offer-list/quantity-offer-list';
import { ProductQuestions } from '@modules/reviews/components/product-questions/product-questions';
import { ProductReviews } from '@modules/reviews/components/product-reviews/product-reviews';
import { Breadcrumb } from '@shared/components/breadcrumb/breadcrumb';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { NavLink } from '@shared/models/navigation.model';
import { PageSeoService } from '@shared/services/page-seo.service';
import { CatalogService } from '../../services/catalog.service';
import { RecentlyViewedService } from '../../services/recently-viewed.service';
import { productStructuredData } from '../../utils/product-structured-data';
import { ProductCarousel } from '../product-carousel/product-carousel';
import { BoughtTogether } from './sections/bought-together/bought-together';
import { BuyBar } from './sections/buy-bar/buy-bar';
import { ProductDescription } from './sections/product-description/product-description';
import { ProductGallery } from './sections/product-gallery/product-gallery';
import { ProductHeading } from './sections/product-heading/product-heading';
import { ProductOffers } from './sections/product-offers/product-offers';
import { ProductPromises } from './sections/product-promises/product-promises';
import { ProductPurchase } from './sections/product-purchase/product-purchase';
import { ProductShare } from './sections/product-share/product-share';

/** One product: pictures, options, price, details, reviews and questions. */

@Component({
  selector: 'app-product-detail-page',
  imports: [
    BoughtTogether,
    Breadcrumb,
    BuyBar,
    DeliveryCheck,
    EmptyState,
    PriceAlertButton,
    ProductCarousel,
    ProductDescription,
    ProductGallery,
    ProductHeading,
    ProductOffers,
    ProductPromises,
    ProductPurchase,
    ProductQuestions,
    ProductReviews,
    ProductShare,
    QuantityOfferList,
    RouterLink,
  ],
  templateUrl: './product-detail-page.html',
  styleUrl: './product-detail-page.css',
})
export class ProductDetailPage {
  private readonly catalog = inject(CatalogService);
  private readonly title = inject(Title);

  /** From the address. */
  readonly productId = input.required<string>();

  protected readonly product = computed(() => this.catalog.productById(this.productId()));
  protected readonly related = computed(() => {
    const product = this.product();
    return product ? this.catalog.relatedProducts(product, 10) : [];
  });
  protected readonly category = computed(() =>
    this.catalog.categories().find(({ slug }) => slug === this.product()?.categorySlug),
  );
  protected readonly parents = computed<NavLink[]>(() => {
    const product = this.product();
    const category = this.category();
    return product && category
      ? [
          {
            label: product.department === 'clothing' ? 'Clothing' : 'Jewellery',
            path: `/${product.department}`,
          },
          { label: category.label, path: `/${product.department}/${category.slug}` },
        ]
      : [];
  });

  /** Goes back to the first colour when another product opens on the same page. */
  protected readonly color = linkedSignal(() => this.product()?.colors[0].name ?? '');

  private readonly recentlyViewed = inject(RecentlyViewedService);
  protected readonly viewed = computed(() =>
    this.recentlyViewed.products().filter(({ id }) => id !== this.productId()),
  );

  constructor() {
    const seo = inject(PageSeoService);
    effect(() => {
      const product = this.product();
      if (product) seo.describe(product.description, productStructuredData(product));
      else seo.reset();
    });
    inject(DestroyRef).onDestroy(() => seo.reset());
    // Browser only, and after the saved list was read.
    afterRenderEffect(() => {
      const id = this.product()?.id;
      if (id) untracked(() => this.recentlyViewed.add(id));
    });
    effect(() => this.title.setTitle(`${this.product()?.name ?? 'Product not found'} | Aasmit`));
  }
}
