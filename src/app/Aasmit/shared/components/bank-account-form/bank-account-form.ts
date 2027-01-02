import { Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BankDetails, SavedBankAccount } from '../../models/bank-account.model';
import { FormField } from '../form-field/form-field';

/** Bank account of a seller or vendor. */

@Component({
  selector: 'app-bank-account-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './bank-account-form.html',
  styleUrl: './bank-account-form.css',
})
export class BankAccountForm {
  readonly account = input<SavedBankAccount | null>();
  readonly saved = output<BankDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    holderName: ['', [Validators.required, Validators.pattern(/\S/)]],
    accountNumber: ['', [Validators.required, Validators.pattern(/^\d{9,18}$/)]],
    ifsc: ['', [Validators.required, Validators.pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/)]],
  });

  constructor() {
    effect(() => {
      const account = this.account();
      if (account) this.form.patchValue({ holderName: account.holderName, ifsc: account.ifsc });
    });
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.saved.emit(this.form.getRawValue());
  }
}
