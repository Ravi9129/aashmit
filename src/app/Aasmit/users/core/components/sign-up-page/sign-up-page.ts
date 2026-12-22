import { Component, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { createId } from '@shared/utils/create-id';
import { Session } from '../../models/session.model';
import { OneTimeCodeService } from '../../services/one-time-code.service';
import { SessionService } from '../../services/session.service';
import { TestUserService } from '../../services/test-user.service';
import { pathAfterSignIn } from '../../utils/account-paths';
import { createPasswordGroup } from '../../utils/password-group';
import { testUserId } from '../../utils/test-user-id';
import { AccountConfirmation } from '../account-confirmation/account-confirmation';
import { OtpForm } from '../otp-form/otp-form';
import { PasswordFields } from '../password-fields/password-fields';

/** Creates a shopper account: details, code, confirmation. Sellers register at /seller/register. */

@Component({
  selector: 'app-sign-up-page',
  imports: [
    AccountConfirmation,
    FormField,
    OtpForm,
    PageHeader,
    PasswordFields,
    ReactiveFormsModule,
    RouterLink,
  ],
  templateUrl: './sign-up-page.html',
  styleUrl: './sign-up-page.css',
})
export class SignUpPage {
  private readonly testUser = inject(TestUserService);
  private readonly oneTimeCode = inject(OneTimeCodeService);
  private readonly session = inject(SessionService);
  private readonly fb = inject(NonNullableFormBuilder);

  /** From the address: where to go afterwards. */
  readonly returnUrl = input<string>();
  protected readonly nextPath = computed(() => pathAfterSignIn('customer', this.returnUrl()));
  protected readonly step = signal<'details' | 'code' | 'done'>('details');
  protected readonly isEmailTaken = signal(false);
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    passwords: createPasswordGroup(),
  });

  protected codeId(): string {
    return `register:${testUserId('customer', this.form.controls.email.value)}`;
  }

  protected sendCode(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.isEmailTaken.set(this.testUser.isTaken('customer', this.form.controls.email.value));
    if (this.isEmailTaken()) return;
    this.oneTimeCode.send(this.codeId());
    this.step.set('code');
  }

  protected signUp(): void {
    const { name, email, passwords } = this.form.getRawValue();
    const session: Session = { role: 'customer', name: name.trim(), accountId: createId('CUS') };
    this.testUser.add(session, email, passwords.password);
    this.session.signIn(session);
    this.step.set('done');
  }
}
