import { computed, inject, Injectable } from '@angular/core';
import { TokenService } from '@shared/api/services/token.service';
import { Session, UserRole } from '../models/session.model';

/**
 * Who is using the site. Every role has its own session, so a seller can also be signed in as a
 * shopper. This is only for showing the right pages: the API checks the account on every request.
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly tokens = inject(TokenService);

  readonly customerId = computed(() => this.sessionOf('customer')?.accountId ?? '');
  readonly sellerId = computed(() => this.sessionOf('seller')?.accountId ?? '');
  readonly vendorId = computed(() => this.sessionOf('vendor')?.accountId ?? '');

  sessionOf(role: UserRole): Session | null {
    const account = this.tokens.accounts()[role];
    return account
      ? {
          role,
          name: account.fullName,
          email: account.email,
          accountId: String(account.accountId),
          isOwner: account.isOwner,
          sections: account.sections,
        }
      : null;
  }

  restore(): void {
    this.tokens.restore();
  }
}
