import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { ProductCompareService } from '@modules/products/compare/services/product-compare.service';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';

/** Compare and share buttons below the price. */
@Component({
  selector: 'app-product-share',
  imports: [Icon],
  templateUrl: './product-share.html',
  styleUrl: './product-share.css',
})
export class ProductShare {
  private readonly document = inject(DOCUMENT);
  protected readonly compare = inject(ProductCompareService);

  readonly product = input.required<Product>();
  protected readonly message = linkedSignal({ source: this.product, computation: () => '' });
  protected readonly isCompared = computed(() => this.compare.has(this.product().id));

  protected toggleCompare(): void {
    if (this.isCompared()) this.compare.remove(this.product().id);
    else this.message.set(this.compare.add(this.product()) ?? '');
  }

  protected async share(): Promise<void> {
    const url = this.document.location.href.split('#')[0];
    const { navigator } = this.document.defaultView!;
    try {
      if (navigator.share) {
        await navigator.share({ title: this.product().name, url });
      } else {
        await navigator.clipboard.writeText(url);
        this.message.set('Link copied.');
      }
    } catch (error) {
      // Closing the share window is not a mistake.
      if ((error as Error).name !== 'AbortError') {
        this.message.set('Copy the link from the address bar.');
      }
    }
  }
}
