import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SessionService } from '@users/core/services/session.service';
import { BULK_TEMPLATE } from '../../data/bulk-template.data';
import { BulkProductRow } from '../../models/bulk-product.model';
import { BulkProductService } from '../../services/bulk-product.service';
import { ProductDraftService } from '../../services/product-draft.service';

/** Adds many products from one file. */
@Component({
  selector: 'app-bulk-upload-page',
  imports: [ConsolePage, RouterLink],
  templateUrl: './bulk-upload-page.html',
  styleUrl: './bulk-upload-page.css',
})
export class BulkUploadPage {
  private readonly bulkProduct = inject(BulkProductService);
  private readonly productDraft = inject(ProductDraftService);
  private readonly listed = inject(ListedProductService);
  private readonly brand = inject(BrandService);
  private readonly categories = inject(CatalogService).categories;
  private readonly sellerId = inject(SessionService).sellerId;

  protected readonly templateUrl = `data:text/csv;charset=utf-8,${encodeURIComponent(BULK_TEMPLATE)}`;
  private readonly result = signal<BulkProductRow[] | string>([]);
  protected readonly addedCount = signal(0);
  protected readonly rows = computed(() => {
    const result = this.result();
    return typeof result === 'string' ? [] : result;
  });
  protected readonly problem = computed(() => {
    const result = this.result();
    return typeof result === 'string' ? result : '';
  });
  protected readonly ready = computed(() => this.rows().filter(({ problems }) => !problems.length));

  protected async open(field: HTMLInputElement): Promise<void> {
    const file = field.files?.[0];
    if (!file) return;
    this.addedCount.set(0);
    this.result.set(
      this.bulkProduct.read(await file.text(), {
        categories: this.categories(),
        brands: this.brand.brandsForSeller(this.sellerId()),
      }),
    );
    // Choosing the same file again after a correction must work.
    field.value = '';
  }

  protected addAll(): void {
    const sellerId = this.sellerId();
    const ready = this.ready();
    for (const { draft } of ready) {
      const category = this.categories().find(({ slug }) => slug === draft.categorySlug)!;
      this.listed.save(this.productDraft.toProduct(draft, { sellerId, category }));
    }
    this.addedCount.set(ready.length);
    this.result.set(this.rows().filter(({ problems }) => problems.length));
  }
}
