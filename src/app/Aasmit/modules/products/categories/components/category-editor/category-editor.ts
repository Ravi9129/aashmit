import { Component, computed, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { ProductArtwork } from '@shared/models/product.model';
import { SizeGuideService } from '../../../size-guide/services/size-guide.service';
import { ARTWORK_KIND_OPTIONS } from '../../data/artwork-kinds.data';
import {
  CategoryDraft,
  CategoryRecord,
  DepartmentRecord,
} from '../../models/category-record.model';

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
  readonly departments = input.required<readonly DepartmentRecord[]>();
  readonly category = input<CategoryRecord>();
  readonly saved = output<CategoryDraft>();

  protected readonly kinds = ARTWORK_KIND_OPTIONS;
  private readonly sizeGuide = inject(SizeGuideService);
  protected readonly sizeGuides = computed(() => [
    { value: '', label: 'No size guide' },
    ...this.sizeGuide.guides.value().map(({ slug, label }) => ({ value: slug, label })),
  ]);
  protected readonly departmentOptions = computed(() => [
    { value: '', label: 'Choose a department' },
    ...this.departments().map(({ departmentId, label }) => ({ value: `${departmentId}`, label })),
  ]);

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    label: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(30)]],
    departmentId: ['', Validators.required],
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
        departmentId: category ? `${category.departmentId}` : '',
        kind,
        color,
        imageUrl: category?.imageUrl ?? '',
        sizeGuide: category?.sizeGuide ?? '',
      });
      // Its products and links belong to this department.
      if (category) this.form.controls.departmentId.disable();
      else this.form.controls.departmentId.enable();
    });
  }

  clear(): void {
    this.form.reset();
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { label, departmentId, kind, color, imageUrl, sizeGuide } = this.form.getRawValue();
    this.saved.emit({
      label: label.trim(),
      departmentId: Number(departmentId),
      artwork: { ...(this.category()?.artwork ?? NEW_ARTWORK), kind, color },
      imageUrl: imageUrl || null,
      sizeGuide: sizeGuide || null,
    });
  }
}
