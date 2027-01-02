import { inject, Injectable } from '@angular/core';
import { SignInResult } from '@shared/api/models/sign-in-result.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TokenService } from '@shared/api/services/token.service';
import { SellerCompanyDetails } from '../models/seller-company.model';

/** New sellers: a code by email, then the application. The master team approves it afterwards. */
@Injectable({ providedIn: 'root' })
export class SellerApplicationService {
  private readonly api = inject(ApiClient);
  private readonly tokens = inject(TokenService);

  async sendCode(email: string): Promise<void> {
    await this.api.send(this.api.post('/store/seller-applications/send-code', { email }));
  }

  /** Adds the store and signs in. */
  async apply(details: SellerCompanyDetails, password: string, code: string): Promise<void> {
    const application = { ...details, password, code };
    this.tokens.save(
      await this.api.send(this.api.post<SignInResult>('/store/seller-applications', application)),
    );
  }
}
