import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ListedProductRow } from '@modules/products/catalog/components/listed-product-row/listed-product-row';
import { LISTING_STATUS_LABELS } from '@modules/products/catalog/data/listing-status.data';
import { ListingStatus } from '@modules/products/catalog/models/team-product.model';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';

@Component({
  selector: 'app-master-products-page',
  imports: [ConsolePage, EmptyState, ListedProductRow, Pager, ReasonDialog],
  templateUrl: './master-products-page.html',
  styleUrl: './master-products-page.css',
})
export class MasterProductsPage {
  private readonly teamProduct = inject(TeamProductService);

  protected readonly statuses = Object.entries(LISTING_STATUS_LABELS).map(([value, { label }]) => ({
    value,
    label,
  }));
  /** From the address, for example when it was opened on the overview page. */
  readonly status = input('', { transform: (value: string | undefined) => value ?? '' });
  protected readonly chosenStatus = linkedSignal(this.status);
  protected readonly words = signal('');
  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly products = this.teamProduct.masterPage(() => ({
    page: this.page(),
    pageSize: this.pageSize,
    status: this.chosenStatus() || undefined,
    words: this.words() || undefined,
  }));
  protected readonly action = new ApiAction();
  protected readonly rejectingId = signal<number | null>(null);

  protected choose(status: string): void {
    this.chosenStatus.set(status);
    this.page.set(1);
  }

  protected search(words: string): void {
    this.words.set(words.trim());
    this.page.set(1);
  }

  protected async setStatus(id: number, status: ListingStatus, reason?: string): Promise<void> {
    await this.action.run(() => this.teamProduct.setStatus(id, status, reason));
    this.products.reload();
  }

  protected async reject(reason: string): Promise<void> {
    await this.setStatus(this.rejectingId()!, 'rejected', reason);
    this.rejectingId.set(null);
  }
}
