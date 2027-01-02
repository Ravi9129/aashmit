import { Component, effect, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-profile-page',
  imports: [FormField, PageHeader, ReactiveFormsModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
})
export class ProfilePage {
  private readonly customer = inject(CustomerService);

  protected readonly form = inject(NonNullableFormBuilder).group({
    fullName: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', Validators.pattern(/^[6-9]\d{9}$/)],
    // The address for signing in, so it is only shown.
    email: [{ value: '', disabled: true }],
  });
  protected readonly isSaved = signal(false);
  protected readonly problem = signal('');

  constructor() {
    effect(() => this.form.patchValue(this.customer.profile.value()));
  }

  protected async save(): Promise<void> {
    this.form.markAllAsTouched();
    this.isSaved.set(false);
    this.problem.set('');
    if (this.form.invalid) return;
    const { fullName, phone } = this.form.getRawValue();
    try {
      await this.customer.saveProfile(fullName.trim(), phone);
      this.isSaved.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
