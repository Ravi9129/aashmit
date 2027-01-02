import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreArticleService } from '../../services/store-article.service';

/** All articles of the style guide. */
@Component({
  selector: 'app-article-list-page',
  imports: [EmptyState, PageHeader, ProductPicture, RouterLink],
  templateUrl: './article-list-page.html',
  styleUrl: './article-list-page.css',
})
export class ArticleListPage {
  private readonly catalog = inject(CatalogService);
  protected readonly articles = inject(StoreArticleService).articles;

  protected readonly items = computed(() =>
    this.articles.value().map((article) => ({
      article,
      artwork: this.catalog.categoryBySlug(article.categorySlug ?? undefined)?.artwork,
    })),
  );
}
