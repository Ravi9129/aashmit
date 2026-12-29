import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { ArticleService } from '../../services/article.service';

/** The master team writes, shows and hides articles. */
@Component({
  selector: 'app-articles-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './articles-page.html',
  styleUrl: './articles-page.css',
})
export class ArticlesPage {
  protected readonly article = inject(ArticleService);
  private readonly categories = inject(CatalogService).categories;
  protected readonly options = computed(() =>
    this.categories().map(({ slug, label }) => ({ value: slug, label })),
  );
  protected readonly problem = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    title: ['', [Validators.required, Validators.maxLength(80)]],
    summary: ['', [Validators.required, Validators.maxLength(140)]],
    categorySlug: ['hoodies', Validators.required],
    text: ['', Validators.required],
  });

  protected publish(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.problem.set(this.article.publish(this.form.getRawValue()));
    if (!this.problem()) this.form.reset();
  }
}
