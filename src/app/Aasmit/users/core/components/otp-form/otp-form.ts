import { Component, DestroyRef, computed, inject, input, output, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { CodeCheck } from '../../models/one-time-code.model';
import { OneTimeCodeService } from '../../services/one-time-code.service';

/** Asks for the 6-digit code that was sent to an email. */

@Component({
  selector: 'app-otp-form',
  imports: [FormField],
  templateUrl: './otp-form.html',
  styleUrl: './otp-form.css',
})
export class OtpForm {
  private readonly oneTimeCode = inject(OneTimeCodeService);
  /** Id the code was sent for. */
  readonly codeId = input.required<string>();
  readonly email = input.required<string>();
  readonly verified = output<void>();
  readonly emailChanged = output<void>();

  protected readonly current = computed(() => this.oneTimeCode.codeFor(this.codeId()));
  private readonly now = signal(Date.now());
  protected readonly secondsLeft = computed(() =>
    Math.max(0, Math.ceil(((this.current()?.resendAt ?? 0) - this.now()) / 1000)),
  );
  protected readonly result = signal<CodeCheck | null>(null);
  protected readonly messages: Partial<Record<CodeCheck, string>> = {
    wrong: 'This code is not right.',
    expired: 'This code is too old. Send a new one.',
    blocked: 'Too many wrong tries. Send a new code.',
  };
  protected readonly control = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^\s*\d{6}\s*$/)],
  });

  constructor() {
    const timer = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected check(event: Event): void {
    event.preventDefault();
    this.control.markAsTouched();
    if (this.control.invalid) return;
    this.result.set(this.oneTimeCode.check(this.codeId(), this.control.value));
    if (this.result() === 'right') this.verified.emit();
  }

  protected resend(): void {
    this.oneTimeCode.send(this.codeId());
    this.now.set(Date.now());
    this.result.set(null);
    this.control.reset();
  }
}
