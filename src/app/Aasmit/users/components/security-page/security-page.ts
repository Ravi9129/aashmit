import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { FormField } from '@shared/components/form-field/form-field';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { AccountDataService } from '../../services/account-data.service';
import { ChangePasswordForm } from '../../core/components/change-password-form/change-password-form';

/** Password, a copy of the data, and closing the account. */
@Component({
  selector: 'app-security-page',
  imports: [ChangePasswordForm, FormField, PageHeader],
  templateUrl: './security-page.html',
  styleUrl: './security-page.css',
})
export class SecurityPage {
  private readonly session = inject(SessionService);
  private readonly accountData = inject(AccountDataService);
  private readonly router = inject(Router);
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly account = computed(() => this.session.sessionOf('customer'));
  protected readonly isClosing = signal(false);
  protected readonly problem = signal('');

  protected readonly dataProblem = signal('');
  /** Typed again, so a borrowed phone is not enough. */
  protected readonly password = new FormControl('', {
    nonNullable: true,
    validators: Validators.required,
  });

  protected async download(): Promise<void> {
    this.dataProblem.set('');
    try {
      const data = new Blob([await this.accountData.export()], { type: 'application/json' });
      const url = URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'aasmit-my-data.json';
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      this.dataProblem.set(apiErrorMessage(error));
    }
  }

  protected async close(): Promise<void> {
    this.password.markAsTouched();
    this.problem.set('');
    if (this.password.invalid) return;
    try {
      await this.accountData.close(this.password.value);
      await this.router.navigate(['/']);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
