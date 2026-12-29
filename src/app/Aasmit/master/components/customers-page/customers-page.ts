import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomerReportService } from '@modules/reports/services/customer-report.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';

/** Shoppers who have ordered, with their value for the store. */

@Component({
  selector: 'app-customers-page',
  imports: [ConsolePage, DatePipe, DecimalPipe, EmptyState, RouterLink],
  templateUrl: './customers-page.html',
  styleUrl: './customers-page.css',
})
export class CustomersPage {
  private readonly customer = inject(CustomerReportService);
  protected readonly search = signal('');
  protected readonly customers = computed(() => {
    const words = this.search().trim().toLowerCase();
    return this.customer
      .customers()
      .filter(({ name, phone, city }) => `${name} ${phone} ${city}`.toLowerCase().includes(words));
  });
}
