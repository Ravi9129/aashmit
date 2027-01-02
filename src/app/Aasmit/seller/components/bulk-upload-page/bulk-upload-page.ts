import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { BULK_TEMPLATE } from '../../data/bulk-template.data';
import { BulkProductRow } from '../../models/bulk-product.model';
import { BulkProductService } from '../../services/bulk-product.service';
import { ProductEditorService } from '../../services/product-editor.service';

/** Adds many products from one file. */
@Component({
  selector: 'app-bulk-upload-page',
  imports: [ConsolePage, RouterLink],
  templateUrl: './bulk-upload-page.html',
  styleUrl: './bulk-upload-page.css',
})
export class BulkUploadPage {
  private readonly bulkProduct = inject(BulkProductService);
  private readonly productEditor = inject(ProductEditorService);

  protected readonly choices = this.productEditor.choices();
  protected readonly action = new ApiAction();
  protected readonly templateUrl = `data:text/csv;charset=utf-8,${encodeURIComponent(BULK_TEMPLATE)}`;
  private readonly result = signal<BulkProductRow[] | string>([]);
  protected readonly addedCount = signal(0);
  protected readonly rows = computed(() => {
    const result = this.result();
    return typeof result === 'string' ? [] : result;
  });
  protected readonly problem = computed(() => {
    const result = this.result();
    return typeof result === 'string' ? result : this.action.problem();
  });
  protected readonly ready = computed(() => this.rows().filter(({ problems }) => !problems.length));

  protected async open(field: HTMLInputElement): Promise<void> {
    const file = field.files?.[0];
    if (!file) return;
    this.addedCount.set(0);
    this.result.set(this.bulkProduct.read(await file.text(), this.choices.value()));
    // Choosing the same file again after a correction must work.
    field.value = '';
  }

  protected async addAll(): Promise<void> {
    const ready = this.ready();
    const drafts = ready.map(({ draft }) => draft);
    if (!(await this.action.run(() => this.productEditor.upload(drafts)))) return;
    this.addedCount.set(ready.length);
    this.result.set(this.rows().filter(({ problems }) => problems.length));
  }
}
