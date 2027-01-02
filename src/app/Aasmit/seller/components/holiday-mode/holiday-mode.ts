import { Component, inject, input, signal } from '@angular/core';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { SellerCompany } from '../../models/seller-company.model';
import { SellerCompanyService } from '../../services/seller-company.service';

/** Takes the store of a seller off sale for a while. */
@Component({
  selector: 'app-holiday-mode',
  imports: [ToggleField],
  templateUrl: './holiday-mode.html',
  styleUrl: './holiday-mode.css',
})
export class HolidayMode {
  private readonly sellerCompany = inject(SellerCompanyService);

  readonly seller = input.required<SellerCompany>();
  protected readonly problem = signal('');

  protected async change(isAway: boolean): Promise<void> {
    this.problem.set('');
    try {
      await this.sellerCompany.setAway(isAway);
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
