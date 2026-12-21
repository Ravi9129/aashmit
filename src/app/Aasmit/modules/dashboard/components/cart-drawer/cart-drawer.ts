import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { SITE_CONFIG } from '@shared/data/site.config';
import { CartService, MAX_QUANTITY } from '../../services/cart.service';
import { Drawer } from '@shared/components/drawer/drawer';
import { Icon } from '@shared/components/icon/icon';
import { ProductArtwork } from '../product-artwork/product-artwork';

@Component({
  selector: 'app-cart-drawer',
  imports: [DecimalPipe, Drawer, Icon, ProductArtwork],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
})
export class CartDrawer {
  protected readonly cart = inject(CartService);
  protected readonly maxQuantity = MAX_QUANTITY;
  protected readonly amountToFreeShipping = computed(() =>
    Math.max(SITE_CONFIG.freeShippingAbove - this.cart.subtotal(), 0),
  );
}
