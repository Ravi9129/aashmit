import { Component, computed, inject, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DepartmentChoiceService } from '@modules/products/categories/services/department-choice.service';
import { FormField } from '@shared/components/form-field/form-field';
import { CouponDraft } from '../../models/coupon.model';

@Component({
  selector: 'app-coupon-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './coupon-editor.html',
  styleUrl: './coupon-editor.css',
})
export class CouponEditor {
  readonly saved = output<CouponDraft>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    code: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9]{3,20}$/)]],
    kind: ['percent' as CouponDraft['kind']],
    value: [10, [Validators.required, Validators.min(1)]],
    minimumOrder: [0, [Validators.required, Validators.min(0)]],
    maximumDiscount: [0, [Validators.required, Validators.min(0)]],
    departmentId: [''],
    oncePerCustomer: [''],
    expiresOn: [''],
  });
  protected readonly problem = signal('');
  protected readonly kinds = [
    { value: 'percent', label: 'Percent' },
    { value: 'amount', label: 'Rupees' },
  ];
  private readonly departmentChoices = inject(DepartmentChoiceService).list().value;
  protected readonly departments = computed(() => [
    { value: '', label: 'All products' },
    ...this.departmentChoices().map(({ departmentId, label }) => ({
      value: `${departmentId}`,
      label,
    })),
  ]);
  protected readonly uses = [
    { value: '', label: 'As often as they like' },
    { value: 'once', label: 'Once' },
  ];

  protected save(): void {
    this.form.markAllAsTouched();
    const { code, departmentId, expiresOn, oncePerCustomer, ...rest } = this.form.getRawValue();
    const isTooMuch = rest.kind === 'percent' && rest.value > 100;
    this.problem.set(isTooMuch ? 'A percent coupon can be at most 100.' : '');
    if (this.form.invalid || isTooMuch) return;
    this.saved.emit({
      ...rest,
      code: code.toUpperCase(),
      departmentId: departmentId ? Number(departmentId) : null,
      isOncePerCustomer: !!oncePerCustomer,
      expiresOn: expiresOn || null,
      isActive: true,
    });
  }

  /** After the coupon was saved. */
  clear(): void {
    this.form.reset();
  }
}
