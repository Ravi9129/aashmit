import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';
import { ProductDraft } from '../../models/product-draft.model';
import { ProductDraftService } from '../../services/product-draft.service';
import { ProductForm } from '../product-form/product-form';

/** Adds a product, or edits one of the seller's own. */

@Component({
  selector: 'app-product-form-page',
  imports: [ConsolePage, EmptyState, ProductForm, RouterLink],
  templateUrl: './product-form-page.html',
  styleUrl: './product-form-page.css',
})
export class ProductFormPage {
  private readonly listed = inject(ListedProductService);
  private readonly draft = inject(ProductDraftService);
  private readonly category = inject(CategoryService);
  private readonly brand = inject(BrandService);
  private readonly router = inject(Router);
  private readonly sellerId = inject(SessionService).sellerId;

  /** From the address. Missing for a new product. */
  readonly productId = input<string>();

  protected readonly product = computed(() => {
    const product = this.listed.productById(this.productId() ?? '');
    return product?.sellerId === this.sellerId() ? product : undefined;
  });
  protected readonly isMissing = computed(() => !!this.productId() && !this.product());
  protected readonly value = computed(() => {
    const product = this.product();
    return product && this.draft.toDraft(product);
  });
  /** A product keeps its category, even when that one was turned off. */
  protected readonly categories = computed(() =>
    this.category
      .allCategories()
      .filter(
        ({ slug }) => this.category.categoryBySlug(slug) || slug === this.product()?.categorySlug,
      ),
  );
  protected readonly brands = computed(() => this.brand.brandsForSeller(this.sellerId()));

  protected save(value: ProductDraft): void {
    const category = this.categories().find(({ slug }) => slug === value.categorySlug);
    if (!category) return;
    this.listed.save(
      this.draft.toProduct(value, {
        sellerId: this.sellerId(),
        category,
        product: this.product(),
      }),
    );
    void this.router.navigateByUrl('/seller/products');
  }
}
