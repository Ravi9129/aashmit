import { computed, inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { cardToProduct } from '@modules/products/catalog/utils/to-product';
import { FullLook, HeroSlide, Mood, Offer, ShopPanel } from '../models/home-content.model';
import { HomeSectionAnswer, StoreHome } from '../models/store-home.model';

/** Banners and sections of the home page, chosen by the master. */
@Injectable({ providedIn: 'root' })
export class HomeContentService {
  private readonly catalog = inject(CatalogService);
  private readonly home = inject(ApiClient).load<StoreHome>(() => '/store/home', {
    banners: [],
    sections: [],
  });

  readonly heroSlides = computed(() =>
    this.home
      .value()
      .banners.map(({ bannerId, backgroundColor, imageUrl, ...banner }): HeroSlide => ({
        ...banner,
        id: `${bannerId}`,
        background: backgroundColor,
        imageUrl: imageUrl ?? undefined,
      })),
  );
  readonly offers = computed<Offer[]>(() => this.sections('offer'));
  readonly shopPanels = computed(() =>
    this.sections('shop-panel').map((section): ShopPanel => ({
      ...section,
      products: section.products.map(cardToProduct),
    })),
  );
  readonly moods = computed(() =>
    this.sections('mood').flatMap(({ title, path, artwork }): Mood[] =>
      artwork ? [{ title, path, artwork }] : [],
    ),
  );
  /** With every colour and size, because the shopper chooses them right there. */
  readonly fullLooks = computed(() =>
    this.sections('full-look').map(({ title, text, products }): FullLook => ({
      heading: title,
      text,
      products: this.catalog.productsByIds(products.map(({ slug }) => slug)),
    })),
  );

  private sections(kind: HomeSectionAnswer['kind']): HomeSectionAnswer[] {
    return this.home.value().sections.filter((section) => section.kind === kind);
  }
}
