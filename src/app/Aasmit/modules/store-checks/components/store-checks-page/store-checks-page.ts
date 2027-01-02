import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { StoreCheck } from '../../models/store-check.model';
import { StoreCheckService } from '../../services/store-check.service';

/** Things that may need a look. Nothing is changed by itself. */
@Component({
  selector: 'app-store-checks-page',
  imports: [ConsolePage, EmptyState, Pager, RouterLink],
  templateUrl: './store-checks-page.html',
  styleUrl: './store-checks-page.css',
})
export class StoreChecksPage {
  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly checks = inject(StoreCheckService).checks(() => ({
    page: this.page(),
    pageSize: this.pageSize,
  }));

  /** Where it can be solved. */
  protected pathOf({ kind, recordId }: StoreCheck): string {
    if (kind === 'shopper-problems') return `/master/customers/${recordId}`;
    return kind === 'category-off' ? '/master/categories' : '/master/products';
  }
}
