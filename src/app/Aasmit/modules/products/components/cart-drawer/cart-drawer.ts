import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { Drawer } from '@shared/components/drawer/drawer';
import { optionLabel, pictureOf } from '@shared/utils/product-variants';
import { CartService } from '../../services/cart.service';
import { SavedForLaterService } from '../../services/saved-for-later.service';
import { ProductPicture } from '../product-picture/product-picture';
import { QuantityPicker } from '../quantity-picker/quantity-picker';
import { SavedForLater } from '../saved-for-later/saved-for-later';

@Component({
  selector: 'app-cart-drawer',
  imports: [DecimalPipe, Drawer, ProductPicture, QuantityPicker, RouterLink, SavedForLater],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
})
export class CartDrawer {
  protected readonly cart = inject(CartService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly optionLabel = optionLabel;
  protected readonly pictureOf = pictureOf;
  protected readonly amountToFreeShipping = computed(() =>
    Math.max(this.settings().freeShippingAbove - this.cart.subtotal(), 0),
  );

  protected readonly later = inject(SavedForLaterService);

  protected close(): void {
    this.cart.isOpen.set(false);
  }
}
