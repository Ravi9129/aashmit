import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { AccountConfirmation } from '@users/core/components/account-confirmation/account-confirmation';
import { OtpForm } from '@users/core/components/otp-form/otp-form';
import { PasswordFields } from '@users/core/components/password-fields/password-fields';
import { Session } from '@users/core/models/session.model';
import { OneTimeCodeService } from '@users/core/services/one-time-code.service';
import { SessionService } from '@users/core/services/session.service';
import { TestUserService } from '@users/core/services/test-user.service';
import { createPasswordGroup } from '@users/core/utils/password-group';
import { testUserId } from '@users/core/utils/test-user-id';
import { SellerDetails } from '../../models/seller-account.model';
import { SellerAccountService } from '../../services/seller-account.service';
import { RegisterSteps } from './sections/register-steps/register-steps';
import { SellerForm } from '../seller-form/seller-form';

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
  private readonly sellerAccount = inject(SellerAccountService);
  private readonly session = inject(SessionService);
  private readonly testUser = inject(TestUserService);
  private readonly oneTimeCode = inject(OneTimeCodeService);
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly step = signal<'details' | 'code' | 'done'>('details');
  protected readonly details = signal<SellerDetails | undefined>(undefined);
  protected readonly passwords = createPasswordGroup();
  protected readonly isEmailTaken = signal(false);
  protected readonly codeId = computed(
    () => `register:${testUserId('seller', this.details()?.email ?? '')}`,
  );

  protected sendCode(details: SellerDetails): void {
    this.passwords.markAllAsTouched();
    this.isEmailTaken.set(this.testUser.isTaken('seller', details.email));
    if (this.passwords.invalid || this.isEmailTaken()) return;
    this.details.set(details);
    this.oneTimeCode.send(this.codeId());
    this.step.set('code');
  }

  protected register(): void {
    const details = this.details();
    if (!details) return;
    const seller = this.sellerAccount.apply(details);
    const session: Session = { role: 'seller', name: seller.storeName, accountId: seller.id };
    this.testUser.add(session, details.email, this.passwords.getRawValue().password);
    this.session.signIn(session);
    this.step.set('done');
  }
}
