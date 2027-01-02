import { Component, computed, DestroyRef, inject, input, output, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';

/** The API sends no second code to the same email before this time. */
const RESEND_AFTER = 30_000;

/** Asks for the 6-digit code that was sent to an email. The API checks it. */

@Component({
  selector: 'app-otp-form',
  imports: [FormField],
  templateUrl: './otp-form.html',
  styleUrl: './otp-form.css',
})
export class OtpForm {
  readonly email = input.required<string>();
  /** Why the last code did not work. */
  readonly problem = input('');
  readonly isBusy = input(false);

  readonly entered = output<string>();
  readonly resendAsked = output<void>();
  readonly emailChanged = output<void>();

  private readonly now = signal(Date.now());
  private readonly resendAt = signal(Date.now() + RESEND_AFTER);
  protected readonly secondsLeft = computed(() =>
    Math.max(0, Math.ceil((this.resendAt() - this.now()) / 1000)),
  );
  protected readonly control = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^\s*\d{6}\s*$/)],
  });

  constructor() {
    const timer = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.control.markAsTouched();
    if (this.control.valid && !this.isBusy()) this.entered.emit(this.control.value.trim());
  }

  protected resend(): void {
    this.now.set(Date.now());
    this.resendAt.set(Date.now() + RESEND_AFTER);
    this.control.reset();
    this.resendAsked.emit();
  }
}
