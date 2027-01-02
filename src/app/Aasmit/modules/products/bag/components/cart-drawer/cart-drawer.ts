import { CouponProgress } from '@modules/offers/components/coupon-progress/coupon-progress';
import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { FreeDeliveryBar } from '@modules/delivery/components/free-delivery-bar/free-delivery-bar';
import { QuantityOfferProgress } from '@modules/quantity-offers/components/quantity-offer-progress/quantity-offer-progress';
import { Drawer } from '@shared/components/drawer/drawer';
import { optionLabel, pictureOf } from '@shared/utils/product-variants';
import { CartService } from '../../services/cart.service';
import { SavedForLaterService } from '../../services/saved-for-later.service';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { QuantityPicker } from '../quantity-picker/quantity-picker';
import { SavedForLater } from '../saved-for-later/saved-for-later';

@Component({
  selector: 'app-cart-drawer',
  imports: [
    CouponProgress,
    DecimalPipe,
    Drawer,
    FreeDeliveryBar,
    ProductPicture,
    QuantityOfferProgress,
    QuantityPicker,
    RouterLink,
    SavedForLater,
  ],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
})
export class CartDrawer {
  protected readonly cart = inject(CartService);
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly optionLabel = optionLabel;
  protected readonly pictureOf = pictureOf;

  protected readonly later = inject(SavedForLaterService);

  protected close(): void {
    this.cart.isOpen.set(false);
  }
}
