import {
  afterRenderEffect,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  linkedSignal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { ProductGallery } from '@modules/products/product-detail/components/product-detail-page/sections/product-gallery/product-gallery';
import { ProductHeading } from '@modules/products/product-detail/components/product-detail-page/sections/product-heading/product-heading';
import { ProductPurchase } from '@modules/products/product-detail/components/product-detail-page/sections/product-purchase/product-purchase';
import { CartService } from '@modules/products/bag/services/cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { Icon } from '@shared/components/icon/icon';
import { QuickViewService } from '../../services/quick-view.service';

/** Pictures, price, options and buy buttons without leaving the page. */
@Component({
  selector: 'app-quick-view-dialog',
  imports: [Icon, ProductGallery, ProductHeading, ProductPurchase, RouterLink],
  templateUrl: './quick-view-dialog.html',
  styleUrl: './quick-view-dialog.css',
})
export class QuickViewDialog {
  private readonly catalog = inject(CatalogService);
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  protected readonly quickView = inject(QuickViewService);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly product = computed(() => {
    const id = this.quickView.productId();
    return id ? this.catalog.productById(id) : undefined;
  });
  protected readonly color = linkedSignal(() => this.product()?.colors[0].name ?? '');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (dialog && !dialog.open) dialog.showModal();
    });
    // The bag or another page takes over.
    effect(() => {
      if (this.cart.isOpen()) this.close();
    });
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) this.close();
    });
  }

  protected close(): void {
    this.quickView.productId.set(null);
  }
}
