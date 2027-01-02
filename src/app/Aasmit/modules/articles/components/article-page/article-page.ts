import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ProductCarousel } from '@modules/products/product-cards/components/product-carousel/product-carousel';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { StoreArticleService } from '../../services/store-article.service';

/** One article with products that fit to it. */
@Component({
  selector: 'app-article-page',
  imports: [DatePipe, EmptyState, PageHeader, ProductPicture, ProductCarousel, RouterLink],
  templateUrl: './article-page.html',
  styleUrl: './article-page.css',
})
export class ArticlePage {
  private readonly catalog = inject(CatalogService);
  /** From the address. */
  readonly articleId = input.required<string>();
  protected readonly parents = [{ label: 'Style guide', path: '/style-guide' }];
  protected readonly loaded = inject(StoreArticleService).article(this.articleId);
  protected readonly article = this.loaded.value;
  protected readonly paragraphs = computed(() => this.article()?.text.split(/\n\s*\n/) ?? []);
  protected readonly artwork = computed(
    () => this.catalog.categoryBySlug(this.article()?.categorySlug ?? undefined)?.artwork,
  );
  private readonly fitting = this.catalog.list(() => {
    const category = this.article()?.categorySlug;
    return category ? { category, pageSize: 12 } : undefined;
  });
  protected readonly products = computed(() => this.fitting.value().items);

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(`${this.article()?.title ?? 'Style guide'} | Aasmit`));
  }
}
