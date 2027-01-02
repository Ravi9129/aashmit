import { Component, computed, inject, input, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { FormField } from '@shared/components/form-field/form-field';
import { UserRole } from '../../models/session.model';
import { AuthService } from '../../services/auth.service';
import { signInPath } from '../../utils/account-paths';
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
  private readonly auth = inject(AuthService);

  readonly role = input.required<UserRole>();

  protected readonly step = signal<'email' | 'code' | 'password' | 'done'>('email');
  protected readonly isBusy = signal(false);
  protected readonly problem = signal('');
  protected readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  protected readonly signIn = computed(() => signInPath(this.role()));
  private code = '';

  protected async sendCode(event?: Event): Promise<void> {
    event?.preventDefault();
    this.email.markAsTouched();
    if (this.email.invalid) return;
    await this.run(async () => {
      await this.auth.sendResetCode(this.role(), this.email.value);
      this.step.set('code');
    });
  }

  /** The API checks the code together with the new password. */
  protected keepCode(code: string): void {
    this.code = code;
    this.problem.set('');
    this.step.set('password');
  }

  protected async savePassword(password: string): Promise<void> {
    await this.run(
      async () => {
        await this.auth.resetPassword(this.role(), this.email.value, this.code, password);
        this.step.set('done');
      },
      // Most likely the code was wrong.
      () => this.step.set('code'),
    );
  }

  private async run(work: () => Promise<void>, failed?: () => void): Promise<void> {
    if (this.isBusy()) return;
    this.problem.set('');
    this.isBusy.set(true);
    try {
      await work();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
      failed?.();
    } finally {
      this.isBusy.set(false);
    }
  }
}
