import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { PageHeader } from '@shared/components/page-header/page-header';
import { AccountConfirmation } from '@users/core/components/account-confirmation/account-confirmation';
import { OtpForm } from '@users/core/components/otp-form/otp-form';
import { PasswordFields } from '@users/core/components/password-fields/password-fields';
import { createPasswordGroup } from '@users/core/utils/password-group';
import { SellerCompanyDetails } from '../../models/seller-company.model';
import { SellerApplicationService } from '../../services/seller-application.service';
import { SellerForm } from '../seller-form/seller-form';
import { RegisterSteps } from './sections/register-steps/register-steps';

/** Registers a store: details, code, confirmation. The master team approves it afterwards. */

@Component({
  selector: 'app-seller-register-page',
  imports: [
    AccountConfirmation,
    OtpForm,
    PageHeader,
    PasswordFields,
    RegisterSteps,
    RouterLink,
    SellerForm,
  ],
  templateUrl: './seller-register-page.html',
  styleUrl: './seller-register-page.css',
})
export class SellerRegisterPage {
  private readonly sellerApplication = inject(SellerApplicationService);

  protected readonly step = signal<'details' | 'code' | 'done'>('details');
  protected readonly details = signal<SellerCompanyDetails | undefined>(undefined);
  protected readonly passwords = createPasswordGroup();
  protected readonly isBusy = signal(false);
  protected readonly problem = signal('');

  protected async sendCode(details: SellerCompanyDetails): Promise<void> {
    this.passwords.markAllAsTouched();
    if (this.passwords.invalid) return;
    this.details.set(details);
    await this.run(async () => {
      await this.sellerApplication.sendCode(details.email);
      this.step.set('code');
    });
  }

  protected async register(code: string): Promise<void> {
    const details = this.details();
    if (!details) return;
    await this.run(async () => {
      await this.sellerApplication.apply(details, this.passwords.getRawValue().password, code);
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
