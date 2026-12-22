import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-profile-page',
  imports: [FormField, PageHeader, ReactiveFormsModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
})
export class ProfilePage {
  private readonly customer = inject(CustomerService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    fullName: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', Validators.pattern(/^[6-9]\d{9}$/)],
    email: ['', Validators.email],
  });
  protected readonly isSaved = signal(false);

  constructor() {
    this.form.patchValue(this.customer.profile(this.customerId()));
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.customer.saveProfile({ id: this.customerId(), ...this.form.getRawValue() });
    this.isSaved.set(true);
  }
}
