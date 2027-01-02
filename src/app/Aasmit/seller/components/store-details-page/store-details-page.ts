import { Component, inject, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SellerCompanyDetails } from '../../models/seller-company.model';
import { SellerCompanyService } from '../../services/seller-company.service';
import { HolidayMode } from '../holiday-mode/holiday-mode';
import { SellerForm } from '../seller-form/seller-form';

@Component({
  selector: 'app-store-details-page',
  imports: [ConsolePage, HolidayMode, SellerForm],
  templateUrl: './store-details-page.html',
  styleUrl: './store-details-page.css',
})
export class StoreDetailsPage {
  private readonly sellerCompany = inject(SellerCompanyService);

  protected readonly company = this.sellerCompany.company;
  protected readonly isSaved = signal(false);
  protected readonly problem = signal('');

  protected async save(details: SellerCompanyDetails): Promise<void> {
    this.isSaved.set(false);
    this.problem.set('');
    try {
      await this.sellerCompany.saveDetails(details);
      this.isSaved.set(true);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
