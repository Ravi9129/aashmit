import { Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { Department } from '@shared/models/product.model';
import { DepartmentDraft } from '../../models/category-record.model';

/** Name and short text of a new or existing department. */
@Component({
  selector: 'app-department-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './department-editor.html',
  styleUrl: './department-editor.css',
})
export class DepartmentEditor {
  readonly department = input<Department>();
  readonly saved = output<DepartmentDraft>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    label: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(30)]],
    description: ['', Validators.maxLength(120)],
  });

  constructor() {
    effect(() => {
      const { label = '', description = '' } = this.department() ?? {};
      this.form.reset({ label, description });
    });
  }

  clear(): void {
    this.form.reset();
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { label, description } = this.form.getRawValue();
    const slug = this.department()?.slug;
    this.saved.emit({
      label: label.trim(),
      description: description.trim(),
      ...(slug && { slug }),
    });
  }
}
