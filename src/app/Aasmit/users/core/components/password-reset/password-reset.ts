import { Component, computed, inject, input, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FormField } from '@shared/components/form-field/form-field';
import { UserRole } from '../../models/session.model';
import { OneTimeCodeService } from '../../services/one-time-code.service';
import { TestUserService } from '../../services/test-user.service';
import { signInPath } from '../../utils/account-paths';
import { testUserId } from '../../utils/test-user-id';
import { AccountConfirmation } from '../account-confirmation/account-confirmation';
import { NewPasswordForm } from '../new-password-form/new-password-form';
import { OtpForm } from '../otp-form/otp-form';

/** Forgotten password of one role: email, code, new password, confirmation. */

@Component({
  selector: 'app-password-reset',
  imports: [AccountConfirmation, FormField, NewPasswordForm, OtpForm, RouterLink],
  templateUrl: './password-reset.html',
  styleUrl: './password-reset.css',
})
export class PasswordReset {
  private readonly testUser = inject(TestUserService);
  private readonly oneTimeCode = inject(OneTimeCodeService);
  readonly role = input.required<UserRole>();

  protected readonly step = signal<'email' | 'code' | 'password' | 'done'>('email');
  protected readonly isUnknown = signal(false);
  protected readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  protected readonly signIn = computed(() => signInPath(this.role()));

  protected codeId(): string {
    return `reset:${testUserId(this.role(), this.email.value)}`;
  }

  protected sendCode(event: Event): void {
    event.preventDefault();
    this.email.markAsTouched();
    if (this.email.invalid) return;
    this.isUnknown.set(!this.testUser.isTaken(this.role(), this.email.value));
    if (this.isUnknown()) return;
    this.oneTimeCode.send(this.codeId());
    this.step.set('code');
  }

  protected savePassword(password: string): void {
    this.testUser.setPassword(this.role(), this.email.value, password);
    this.step.set('done');
  }
}
