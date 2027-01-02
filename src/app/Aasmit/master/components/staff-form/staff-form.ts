import { Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { StaffDetails } from '../../models/staff-member.model';
import { StaffSections } from '../staff-sections/staff-sections';

@Component({
  selector: 'app-staff-form',
  imports: [FormField, StaffSections],
  templateUrl: './staff-form.html',
  styleUrl: './staff-form.css',
})
export class StaffForm {
  readonly problem = input<string | null>(null);
  readonly saved = output<StaffDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
  });

  protected save(sections: string[]): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, email } = this.form.getRawValue();
    this.saved.emit({ fullName: name.trim(), email: email.trim(), sections });
  }
}
