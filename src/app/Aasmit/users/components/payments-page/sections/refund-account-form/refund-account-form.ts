import { Component, effect, input, output, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';

/** UPI ID for refunds of cash orders. */

@Component({
  selector: 'app-refund-account-form',
  imports: [FormField],
  templateUrl: './refund-account-form.html',
  styleUrl: './refund-account-form.css',
})
export class RefundAccountForm {
  readonly upiId = input.required<string>();
  readonly saved = output<string>();
  protected readonly control = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^[\w.-]{2,}@[a-zA-Z]{2,}$/)],
  });
  protected readonly isSaved = signal(false);

  constructor() {
    effect(() => this.control.setValue(this.upiId()));
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.control.markAsTouched();
    this.isSaved.set(this.control.valid);
    if (this.control.valid) this.saved.emit(this.control.value);
  }
}
