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
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { ProductPrice } from '@modules/products/product-cards/components/product-price/product-price';
import { ProductPurchase } from '@modules/products/product-detail/components/product-detail-page/sections/product-purchase/product-purchase';
import { Icon } from '@shared/components/icon/icon';
import { pictureOf } from '@shared/utils/product-variants';
import { CartService } from '../../services/cart.service';
import { OptionChoiceService } from '../../services/option-choice.service';

/** Colour and size for the bag button of a product card, without leaving the page. */
@Component({
  selector: 'app-option-dialog',
  imports: [Icon, ProductPicture, ProductPrice, ProductPurchase, RouterLink],
  templateUrl: './option-dialog.html',
  styleUrl: './option-dialog.css',
})
export class OptionDialog {
  private readonly catalog = inject(CatalogService);
  private readonly cart = inject(CartService);
  private readonly optionChoice = inject(OptionChoiceService);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly product = computed(() => {
    const choice = this.optionChoice.choice();
    return choice ? this.catalog.productById(choice.productId) : undefined;
  });
  protected readonly color = linkedSignal(
    () => this.optionChoice.choice()?.color ?? this.product()?.colors[0].name ?? '',
  );
  protected readonly picture = computed(() => {
    const product = this.product();
    return product && pictureOf(product, this.color());
  });

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (dialog && !dialog.open) dialog.showModal();
    });
    // The bag or another page takes over.
    effect(() => {
      if (this.cart.isOpen()) this.close();
    });
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationStart) this.close();
      });
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }

  protected close(): void {
    this.optionChoice.choice.set(null);
  }
}
