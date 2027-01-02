import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { FormField } from '@shared/components/form-field/form-field';
import { PictureField } from '@shared/components/picture-field/picture-field';
import { Category } from '@shared/models/product.model';
import { Banner } from '../../models/banner.model';
import { BannerDraft } from '../../services/banner.service';

const EMPTY = { heading: '', text: '', actionLabel: 'Shop now', path: '', background: '#5a0a22' };

/** Words, picture, colour and target of a home page banner, new or saved. */
@Component({
  selector: 'app-banner-editor',
  imports: [FormField, PictureField, ReactiveFormsModule],
  templateUrl: './banner-editor.html',
  styleUrl: './banner-editor.css',
})
export class BannerEditor {
  readonly categories = input.required<readonly Category[]>();
  /** The banner to change. Without it a new one is made. */
  readonly banner = input<Banner>();
  readonly saved = output<BannerDraft>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    heading: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(60)]],
    text: ['', [Validators.required, Validators.maxLength(140)]],
    actionLabel: ['', [Validators.required, Validators.maxLength(24)]],
    path: ['', Validators.required],
    background: [''],
  });
  protected readonly imageUrl = signal('');
  protected readonly options = computed(() => {
    const options = this.categories().map((category) => ({
      value: categoryPath(category),
      label: category.label,
    }));
    const path = this.banner()?.path;
    // A banner can also open a department or another page.
    const isOther = path && !options.some(({ value }) => value === path);
    return [
      isOther ? { value: path, label: 'Same page as now' } : { value: '', label: 'Choose one' },
      ...options,
    ];
  });

  constructor() {
    effect(() => this.fill(this.banner()));
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const words = this.form.getRawValue();
    const banner = this.banner();
    const category = this.categories().find((item) => categoryPath(item) === words.path);
    const isSamePage = words.path === banner?.path;
    this.saved.emit({
      ...words,
      imageUrl: this.imageUrl() || undefined,
      artworks: isSamePage ? banner.artworks : category ? [category.artwork] : [],
    });
    if (!banner) this.fill();
  }

  private fill(banner?: Banner): void {
    const { heading, text, actionLabel, path, background } = banner ?? EMPTY;
    this.form.reset({ heading, text, actionLabel, path, background });
    this.imageUrl.set(banner?.imageUrl ?? '');
  }
}
