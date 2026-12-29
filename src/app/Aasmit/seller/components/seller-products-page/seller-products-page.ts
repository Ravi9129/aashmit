import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ListedProductRow } from '@modules/products/catalog/components/listed-product-row/listed-product-row';
import { ListedProduct } from '@modules/products/catalog/models/listed-product.model';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';

@Component({
  selector: 'app-seller-products-page',
  imports: [ConsolePage, EmptyState, ListedProductRow, RouterLink],
  templateUrl: './seller-products-page.html',
  styleUrl: './seller-products-page.css',
})
export class SellerProductsPage {
  private readonly listed = inject(ListedProductService);
  private readonly sellerId = inject(SessionService).sellerId;
  protected readonly products = computed(() => this.listed.productsBySeller(this.sellerId()));

  protected hide(id: string): void {
    this.listed.setStatus(id, 'hidden');
  }

  /** Saving again follows the approval rule of the master team. */
  protected show(product: ListedProduct): void {
    this.listed.save(product);
  }
}
