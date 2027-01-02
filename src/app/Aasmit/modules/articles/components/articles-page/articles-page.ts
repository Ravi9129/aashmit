import { Component, computed, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { StoreArticle } from '../../models/store-article.model';
import { ArticleService } from '../../services/article.service';

/** The master team writes, shows and hides articles. */
@Component({
  selector: 'app-articles-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './articles-page.html',
  styleUrl: './articles-page.css',
})
export class ArticlesPage {
  private readonly article = inject(ArticleService);
  private readonly categories = inject(CatalogService).filledCategories;

  protected readonly articles = this.article.list();
  protected readonly action = new ApiAction();
  protected readonly options = computed(() => [
    { value: '', label: 'None' },
    ...this.categories().map(({ slug, label }) => ({ value: slug, label })),
  ]);
  protected readonly form = inject(NonNullableFormBuilder).group({
    title: ['', [Validators.required, Validators.maxLength(80)]],
    summary: ['', [Validators.required, Validators.maxLength(140)]],
    categorySlug: [''],
    text: ['', Validators.required],
  });

  protected async publish(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { categorySlug, ...words } = this.form.getRawValue();
    const draft = { ...words, categorySlug: categorySlug || null, isPublished: true };
    if (!(await this.action.run(() => this.article.add(draft)))) return;
    this.form.reset();
    this.articles.reload();
  }

  protected async setPublished(article: StoreArticle, isPublished: boolean): Promise<void> {
    await this.action.run(() => this.article.change({ ...article, isPublished }));
    this.articles.reload();
  }
}
