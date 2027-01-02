import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { AuthService } from '../../services/auth.service';
import { pathAfterSignIn } from '../../utils/account-paths';
import { createPasswordGroup } from '../../utils/password-group';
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
  private readonly auth = inject(AuthService);
  private readonly fb = inject(NonNullableFormBuilder);

  /** From the address: where to go afterwards. */
  readonly returnUrl = input<string>();
  /** From the address: the code of the friend who sent the link. */
  readonly invite = input<string>();

  private readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly inviteAmount = computed(() => this.settings().referralAmount);
  protected readonly nextPath = computed(() => pathAfterSignIn('customer', this.returnUrl()));
  protected readonly step = signal<'details' | 'code' | 'done'>('details');
  protected readonly isBusy = signal(false);
  protected readonly problem = signal('');
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    passwords: createPasswordGroup(),
    invite: [''],
  });

  constructor() {
    effect(() => this.form.controls.invite.setValue(this.invite() ?? ''));
  }

  protected async sendCode(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    await this.run(async () => {
      await this.auth.sendSignUpCode(this.form.controls.email.value);
      this.step.set('code');
    });
  }

  protected async signUp(code: string): Promise<void> {
    const { name, email, passwords, invite } = this.form.getRawValue();
    await this.run(async () => {
      await this.auth.signUp(
        {
          fullName: name.trim(),
          email,
          password: passwords.password,
          inviteCode: invite.trim(),
        },
        code,
      );
      this.step.set('done');
    });
  }

  protected changeDetails(): void {
    this.problem.set('');
    this.step.set('details');
  }

  private async run(work: () => Promise<void>): Promise<void> {
    if (this.isBusy()) return;
    this.problem.set('');
    this.isBusy.set(true);
    try {
      await work();
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    } finally {
      this.isBusy.set(false);
    }
  }
}
