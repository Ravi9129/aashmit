import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { SellerCompany, SellerCompanyDetails } from '../models/seller-company.model';

/** The store of the signed-in seller. */
@Injectable({ providedIn: 'root' })
export class SellerCompanyService {
  private readonly api = inject(ApiClient);
  private readonly session = inject(SessionService);

  readonly company = this.api.load<SellerCompany, SellerCompany | null>(
    () => (this.session.sellerId() ? '/seller/company' : undefined),
    null,
  );

  /** A rejected seller who corrects the details goes back to the review list. */
  async saveDetails(details: SellerCompanyDetails): Promise<void> {
    await this.save({ ...details, isAway: !!this.company.value()?.isAway });
  }

  async setAway(isAway: boolean): Promise<void> {
    const company = this.company.value();
    if (company) await this.save({ ...company, isAway });
  }

  private async save(company: SellerCompanyDetails & { isAway: boolean }): Promise<void> {
    this.company.set(await this.api.send(this.api.put<SellerCompany>('/seller/company', company)));
  }
}
