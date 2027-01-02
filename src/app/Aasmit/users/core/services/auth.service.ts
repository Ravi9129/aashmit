import { inject, Injectable } from '@angular/core';
import { SignInResult } from '@shared/api/models/sign-in-result.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TokenService } from '@shared/api/services/token.service';
import { firstValueFrom } from 'rxjs';
import { UserRole } from '../models/session.model';

export interface NewCustomer {
  fullName: string;
  email: string;
  password: string;
  inviteCode: string;
}

/** Signing in and out, new shopper accounts and passwords. Every method fails with the API error. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClient);
  private readonly tokens = inject(TokenService);

  async signIn(role: UserRole, email: string, password: string): Promise<void> {
    this.tokens.save(
      await firstValueFrom(
        this.api.post<SignInResult>('/auth/sign-in', { role, email: email.trim(), password }),
      ),
    );
  }

  /** The other roles stay signed in. Works without internet too: the API session then runs out. */
  async signOut(role: UserRole): Promise<void> {
    const refreshToken = this.tokens.read(role)?.refreshToken;
    this.tokens.remove(role);
    if (!refreshToken) return;
    await firstValueFrom(this.api.post('/auth/sign-out', { refreshToken })).catch(() => undefined);
  }

  /** Emails a code to a new shopper. The answer never says if the email has an account. */
  async sendSignUpCode(email: string): Promise<void> {
    await firstValueFrom(this.api.post('/auth/register/send-code', { email: email.trim() }));
  }

  /** Adds the shopper and signs in. */
  async signUp(customer: NewCustomer, code: string): Promise<void> {
    this.tokens.save(
      await firstValueFrom(
        this.api.post<SignInResult>('/auth/register', {
          ...customer,
          email: customer.email.trim(),
          code,
        }),
      ),
    );
  }

  /** Emails a code for a forgotten password. */
  async sendResetCode(role: UserRole, email: string): Promise<void> {
    await firstValueFrom(this.api.post('/auth/send-code', { role, email: email.trim() }));
  }

  async resetPassword(
    role: UserRole,
    email: string,
    code: string,
    newPassword: string,
  ): Promise<void> {
    await firstValueFrom(
      this.api.post('/auth/reset-password', { role, email: email.trim(), code, newPassword }),
    );
  }

  /** The API ends every sign-in after a new password, so this one starts again. */
  async changePassword(
    role: UserRole,
    email: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    await firstValueFrom(
      this.api.postAs(role, '/auth/change-password', { currentPassword, newPassword }),
    );
    await this.signIn(role, email, newPassword);
  }
}
