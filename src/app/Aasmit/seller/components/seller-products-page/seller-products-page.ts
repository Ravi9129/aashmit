import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { ListedProductRow } from '@modules/products/catalog/components/listed-product-row/listed-product-row';
import { TeamProduct } from '@modules/products/catalog/models/team-product.model';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { ProductEditorService } from '../../services/product-editor.service';

@Component({
  selector: 'app-seller-products-page',
  imports: [ConsolePage, EmptyState, ListedProductRow, Pager, RouterLink],
  templateUrl: './seller-products-page.html',
  styleUrl: './seller-products-page.css',
})
export class SellerProductsPage {
  private readonly teamProduct = inject(TeamProductService);
  private readonly productEditor = inject(ProductEditorService);

  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly words = signal('');
  protected readonly products = this.teamProduct.ownPage(() => ({
    page: this.page(),
    pageSize: this.pageSize,
    words: this.words() || undefined,
  }));
  protected readonly action = new ApiAction();

  protected search(words: string): void {
    this.words.set(words.trim());
    this.page.set(1);
  }

  protected async hide({ productId }: TeamProduct): Promise<void> {
    await this.action.run(() => this.teamProduct.hide(productId));
    this.products.reload();
  }

  /** Saving again follows the approval rule of the master team. */
  protected async show(product: TeamProduct): Promise<void> {
    await this.action.run(() => this.productEditor.saveAgain(product));
    this.products.reload();
  }
}
