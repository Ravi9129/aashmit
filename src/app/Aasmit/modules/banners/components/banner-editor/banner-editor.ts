import { Component, computed, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { FormField } from '@shared/components/form-field/form-field';
import { Category } from '@shared/models/product.model';
import { BannerDraft } from '../../services/banner.service';

/** Words, colour and target of a new home page banner. */
@Component({
  selector: 'app-banner-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './banner-editor.html',
  styleUrl: './banner-editor.css',
})
export class BannerEditor {
  readonly categories = input.required<readonly Category[]>();
  readonly saved = output<BannerDraft>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    heading: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(60)]],
    text: ['', [Validators.required, Validators.maxLength(140)]],
    actionLabel: ['Shop now', [Validators.required, Validators.maxLength(24)]],
    categorySlug: ['', Validators.required],
    background: ['#5a0a22'],
  });
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a category' },
    ...this.categories().map(({ slug, label }) => ({ value: slug, label })),
  ]);

  protected save(): void {
    this.form.markAllAsTouched();
    const { categorySlug, ...words } = this.form.getRawValue();
    const category = this.categories().find(({ slug }) => slug === categorySlug);
    if (this.form.invalid || !category) return;
    this.saved.emit({
      ...words,
      path: categoryPath(category),
      artworks: [category.artwork],
    });
    this.form.reset();
  }
}
