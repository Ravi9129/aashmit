import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomerCareService } from '@modules/customer-care/services/customer-care.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';

@Component({
  selector: 'app-customers-page',
  imports: [ConsolePage, DatePipe, DecimalPipe, EmptyState, Pager, RouterLink],
  templateUrl: './customers-page.html',
  styleUrl: './customers-page.css',
})
export class CustomersPage {
  protected readonly words = signal('');
  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly customers = inject(CustomerCareService).values(() => ({
    words: this.words() || undefined,
    page: this.page(),
    pageSize: this.pageSize,
  }));

  protected search(words: string): void {
    this.words.set(words.trim());
    this.page.set(1);
  }
}
