import { Component, computed, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { Category, Department, ProductArtwork } from '@shared/models/product.model';
import { SIZE_GUIDE_OPTIONS } from '../../../size-guide/data/size-guide.data';
import { ARTWORK_KIND_OPTIONS } from '../../data/artwork-kinds.data';
import { CategoryDraft } from '../../models/category-record.model';

/** Colours of a new category drawing. */
const NEW_ARTWORK: ProductArtwork = {
  kind: 'parcel',
  color: '#c08a4a',
  trim: '#7a0f2e',
  backdrop: '#f6ebdc',
};

/** Name, department, picture and size help of a new or existing category. */
@Component({
  selector: 'app-category-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './category-editor.html',
  styleUrl: './category-editor.css',
})
export class CategoryEditor {
  readonly departments = input.required<readonly Department[]>();
  readonly category = input<Category>();
  readonly saved = output<CategoryDraft>();

  protected readonly kinds = ARTWORK_KIND_OPTIONS;
  protected readonly sizeGuides = SIZE_GUIDE_OPTIONS;
  protected readonly departmentOptions = computed(() => [
    { value: '', label: 'Choose a department' },
    ...this.departments().map(({ slug, label }) => ({ value: slug, label })),
  ]);

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    label: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(30)]],
    department: ['', Validators.required],
    kind: [NEW_ARTWORK.kind],
    color: [NEW_ARTWORK.color],
    imageUrl: ['', Validators.pattern(/^https:\/\/\S+$/)],
    sizeGuide: [''],
  });

  constructor() {
    effect(() => {
      const category = this.category();
      const { kind, color } = category?.artwork ?? NEW_ARTWORK;
      this.form.reset({
        label: category?.label ?? '',
        department: category?.department ?? '',
        kind,
        color,
        imageUrl: category?.imageUrl ?? '',
        sizeGuide: category?.sizeGuide ?? '',
      });
      // Its products and links belong to this department.
      if (category) this.form.controls.department.disable();
      else this.form.controls.department.enable();
    });
  }

  clear(): void {
    this.form.reset();
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { label, department, kind, color, imageUrl, sizeGuide } = this.form.getRawValue();
    const category = this.category();
    this.saved.emit({
      label: label.trim(),
      department,
      artwork: { ...(category?.artwork ?? NEW_ARTWORK), kind, color },
      imageUrl: imageUrl || undefined,
      sizeGuide: sizeGuide || undefined,
      ...(category && { slug: category.slug }),
    });
  }
}
