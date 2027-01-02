import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { FormField } from '@shared/components/form-field/form-field';
import { toSlug } from '@shared/utils/create-id';
import { ColorGroup } from '../../models/color-group.model';
import { ProductChoices } from '../../models/product-choices.model';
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
  readonly choices = input.required<ProductChoices>();
  readonly isSaving = input(false);
  readonly saved = output<ProductDraft>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    categoryId: ['', Validators.required],
    brandId: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    compareAtPrice: [0, [Validators.required, Validators.min(0)]],
    hsnCode: ['', Validators.pattern(/^\d{4,8}$/)],
    gstPercent: [null as number | null, [Validators.min(0), Validators.max(100)]],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    highlights: [''],
    details: [''],
    sizes: [''],
    startingStock: [0, [Validators.required, Validators.min(0)]],
    isCashOnDeliveryAllowed: [true],
  });
  protected readonly colors = this.fb.array([this.colorGroup()]);

  protected readonly categoryOptions = computed(() => [
    { value: '', label: 'Choose a category' },
    ...this.choices().categories.map(({ categoryId, label, departmentLabel }) => ({
      value: `${categoryId}`,
      label: `${label} (${departmentLabel})`,
    })),
  ]);
  protected readonly brandOptions = computed(() => [
    { value: '', label: 'Choose a brand' },
    ...this.choices().brands.map(({ brandId, name }) => ({ value: `${brandId}`, label: name })),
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
    color: ColorDraft = {
      name: '',
      colorCode: '#7a0f2e',
      imageUrls: [],
      spinImageUrls: [],
    },
  ): ColorGroup {
    return this.fb.group({
      name: [color.name, [Validators.required, Validators.pattern(/[a-z0-9]/i)]],
      colorCode: [color.colorCode],
      imageUrls: this.fb.control(color.imageUrls),
      spinImageUrls: this.fb.control(color.spinImageUrls),
    });
  }
}
