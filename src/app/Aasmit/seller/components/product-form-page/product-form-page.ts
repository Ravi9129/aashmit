import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ProductDraft } from '../../models/product-draft.model';
import { ProductEditorService } from '../../services/product-editor.service';
import { toProductDraft } from '../../utils/product-draft';
import { ProductForm } from '../product-form/product-form';

@Component({
  selector: 'app-product-form-page',
  imports: [ConsolePage, EmptyState, ProductForm, RouterLink],
  templateUrl: './product-form-page.html',
  styleUrl: './product-form-page.css',
})
export class ProductFormPage {
  private readonly productEditor = inject(ProductEditorService);
  private readonly router = inject(Router);

  /** From the address. Missing for a new product. */
  readonly productId = input<string>();
  protected readonly product = inject(TeamProductService).product(this.productId);
  protected readonly choices = this.productEditor.choices();
  protected readonly action = new ApiAction();
  protected readonly value = computed(() => {
    const product = this.product.value();
    return product ? toProductDraft(product) : undefined;
  });
  protected readonly isReady = computed(
    () => this.choices.isLoaded() && (!this.productId() || !!this.value()),
  );

  protected async save(draft: ProductDraft): Promise<void> {
    const product = this.product.value();
    const isSaved = await this.action.run(() =>
      product ? this.productEditor.change(product, draft) : this.productEditor.add(draft),
    );
    if (isSaved) void this.router.navigateByUrl('/seller/products');
  }
}
