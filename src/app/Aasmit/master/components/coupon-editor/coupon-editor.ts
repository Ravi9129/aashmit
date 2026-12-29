import { Component, computed, inject, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { FormField } from '@shared/components/form-field/form-field';
import { Coupon } from '../../models/coupon.model';

@Component({
  selector: 'app-coupon-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './coupon-editor.html',
  styleUrl: './coupon-editor.css',
})
export class CouponEditor {
  readonly saved = output<Coupon>();

  private readonly category = inject(CategoryService);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    id: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9]{3,20}$/)]],
    kind: ['percent' as Coupon['kind']],
    value: [10, [Validators.required, Validators.min(1)]],
    minimumOrder: [0, [Validators.required, Validators.min(0)]],
    maximumDiscount: [0, [Validators.required, Validators.min(0)]],
    department: [''],
    oncePerCustomer: [''],
    expiresOn: [''],
  });
  protected readonly problem = signal('');
  protected readonly kinds = [
    { value: 'percent', label: 'Percent' },
    { value: 'amount', label: 'Rupees' },
  ];
  protected readonly departments = computed(() => [
    { value: '', label: 'All products' },
    ...this.category.departments().map(({ slug, label }) => ({ value: slug, label })),
  ]);

  protected readonly uses = [
    { value: '', label: 'As often as they like' },
    { value: 'once', label: 'Once' },
  ];

  protected save(): void {
    this.form.markAllAsTouched();
    const { id, department, expiresOn, oncePerCustomer, ...rest } = this.form.getRawValue();
    const isTooMuch = rest.kind === 'percent' && rest.value > 100;
    this.problem.set(isTooMuch ? 'A percent coupon can be at most 100.' : '');
    if (this.form.invalid || isTooMuch) return;
    this.saved.emit({
      ...rest,
      id: id.toUpperCase(),
      ...(department && { department }),
      ...(oncePerCustomer && { oncePerCustomer: true }),
      ...(expiresOn && { expiresOn }),
      isActive: true,
    });
    this.form.reset();
  }
}
