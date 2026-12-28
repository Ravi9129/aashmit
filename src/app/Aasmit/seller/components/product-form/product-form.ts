import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Brand } from '@modules/brands/models/brand.model';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { FormField } from '@shared/components/form-field/form-field';
import { Category } from '@shared/models/product.model';
import { toSlug } from '@shared/utils/create-id';
import { ColorGroup } from '../../models/color-group.model';
import { ColorDraft, ProductDraft } from '../../models/product-draft.model';
import { ProductColorFields } from '../product-color-fields/product-color-fields';

/** All product fields: basics, price, colours, sizes and description. */

@Component({
  selector: 'app-product-form',
  imports: [ToggleField, FormField, ProductColorFields, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  readonly value = input<ProductDraft>();
  readonly categories = input.required<readonly Category[]>();
  readonly brands = input.required<readonly Brand[]>();
  readonly saved = output<ProductDraft>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    categorySlug: ['', Validators.required],
    brandId: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    compareAtPrice: [0, [Validators.required, Validators.min(0)]],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    highlights: [''],
    details: [''],
    sizes: [''],
    startingStock: [0, [Validators.required, Validators.min(0)]],
    cashOnDelivery: [true],
  });
  protected readonly colors = this.fb.array([this.colorGroup()]);

  protected readonly categoryOptions = computed(() => [
    { value: '', label: 'Choose a category' },
    ...this.categories().map(({ slug, label }) => ({ value: slug, label })),
  ]);
  protected readonly brandOptions = computed(() => [
    { value: '', label: 'Choose a brand' },
    ...this.brands().map(({ id, name }) => ({ value: id, label: name })),
  ]);
  protected readonly problem = signal('');

  constructor() {
    effect(() => {
      const value = this.value();
      if (!value) return;
      this.form.patchValue(value);
      this.colors.clear();
      value.colors.forEach((color) => this.colors.push(this.colorGroup(color)));
    });
  }

  protected addColor(): void {
    this.colors.push(this.colorGroup());
  }

  protected removeColor(index: number): void {
    this.colors.removeAt(index);
  }

  protected save(): void {
    this.form.markAllAsTouched();
    this.colors.markAllAsTouched();
    const colors = this.colors.getRawValue();
    const names = colors.map(({ name }) => toSlug(name));
    const isRepeated = new Set(names).size < names.length;
    const isValid = this.form.valid && this.colors.valid;
    this.problem.set(
      !isValid
        ? 'Some details are missing or wrong. Check the fields marked above.'
        : isRepeated
          ? 'Every colour needs its own name.'
          : '',
    );
    if (!this.problem()) this.saved.emit({ ...this.form.getRawValue(), colors });
  }

  private colorGroup(
    color: ColorDraft = { name: '', color: '#7a0f2e', photos: '', spinPhotos: '' },
  ): ColorGroup {
    return this.fb.group({
      name: [color.name, [Validators.required, Validators.pattern(/[a-z0-9]/i)]],
      color: [color.color],
      photos: [color.photos],
      spinPhotos: [color.spinPhotos],
    });
  }
}
