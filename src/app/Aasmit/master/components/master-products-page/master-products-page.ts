import { Component, computed, inject, signal } from '@angular/core';
import { ListedProductRow } from '@modules/products/catalog/components/listed-product-row/listed-product-row';
import { LISTING_STATUS_LABELS } from '@modules/products/catalog/data/listing-status.data';
import { ListingStatus } from '@modules/products/catalog/models/listed-product.model';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';

/** Every product. Those waiting for approval come first. */

@Component({
  selector: 'app-master-products-page',
  imports: [ConsolePage, EmptyState, ListedProductRow, ReasonDialog],
  templateUrl: './master-products-page.html',
  styleUrl: './master-products-page.css',
})
export class MasterProductsPage {
  private readonly listed = inject(ListedProductService);
  private readonly seller = inject(SellerAccountService);

  protected readonly status = signal('');
  protected readonly statuses = Object.entries(LISTING_STATUS_LABELS).map(([value, { label }]) => ({
    value,
    label,
  }));
  protected readonly products = computed(() =>
    this.listed
      .products()
      .filter((product) => !this.status() || product.status === this.status())
      .sort((a, b) => Number(b.status === 'in-review') - Number(a.status === 'in-review'))
      .map((product) => ({
        ...product,
        sellerName: this.seller.sellerById(product.sellerId)?.storeName ?? '',
      })),
  );
  protected readonly rejectingId = signal<string | null>(null);

  protected setStatus(id: string, status: ListingStatus): void {
    this.listed.setStatus(id, status);
  }

  protected reject(reason: string): void {
    this.listed.setStatus(this.rejectingId()!, 'rejected', reason);
    this.rejectingId.set(null);
  }
}
