import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { AccountDataService } from '../../services/account-data.service';
import { ChangePasswordForm } from '../../core/components/change-password-form/change-password-form';

/** Password, a copy of the data, and closing the account. */
@Component({
  selector: 'app-security-page',
  imports: [ChangePasswordForm, PageHeader],
  templateUrl: './security-page.html',
  styleUrl: './security-page.css',
})
export class SecurityPage {
  private readonly customerId = inject(SessionService).customerId;
  private readonly accountData = inject(AccountDataService);
  private readonly router = inject(Router);
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly account = computed(() => this.accountData.accountOf(this.customerId()));
  protected readonly isClosing = signal(false);
  protected readonly problem = signal('');

  protected download(): void {
    const data = new Blob([this.accountData.export(this.customerId())], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(data);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aasmit-my-data.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  protected close(): void {
    const problem = this.accountData.close(this.customerId());
    this.problem.set(problem ?? '');
    this.isClosing.set(false);
    if (!problem) void this.router.navigate(['/']);
  }
}
