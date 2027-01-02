import { Component, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { SellerCompanyDetails } from '../../models/seller-company.model';
import { DepartmentChoiceService } from '@modules/products/categories/services/department-choice.service';

/** Store and contact details, for applying and for later changes. */

@Component({
  selector: 'app-seller-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './seller-form.html',
  styleUrl: './seller-form.css',
})
export class SellerForm {
  readonly seller = input<SellerCompanyDetails>();
  readonly actionLabel = input.required<string>();
  readonly saved = output<SellerCompanyDetails>();

  protected readonly departments = inject(DepartmentChoiceService).list();
  protected readonly chosen = signal<readonly number[]>([]);
  protected readonly isDepartmentMissing = signal(false);

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    storeName: ['', [Validators.required, Validators.pattern(/\S/)]],
    contactName: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    email: ['', [Validators.required, Validators.email]],
    gstin: ['', Validators.pattern(/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/)],
    pickupAddress: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  constructor() {
    effect(() => {
      const seller = this.seller();
      if (!seller) return;
      this.form.patchValue(seller);
      this.chosen.set(seller.departmentIds);
    });
  }

  protected toggle(departmentId: number): void {
    this.chosen.update((chosen) =>
      chosen.includes(departmentId)
        ? chosen.filter((item) => item !== departmentId)
        : [...chosen, departmentId],
    );
    this.isDepartmentMissing.set(false);
  }

  protected save(): void {
    this.form.markAllAsTouched();
    this.isDepartmentMissing.set(!this.chosen().length);
    if (this.form.invalid || !this.chosen().length) return;
    this.saved.emit({ ...this.form.getRawValue(), departmentIds: [...this.chosen()] });
  }
}
