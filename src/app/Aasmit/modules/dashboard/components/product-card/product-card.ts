import { Component, computed, inject, input } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { Icon } from '@shared/components/icon/icon';
import { ProductArtwork } from '../product-artwork/product-artwork';
import { ProductPrice } from '../product-price/product-price';

@Component({
  selector: 'app-product-card',
  imports: [Icon, ProductArtwork, ProductPrice],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  readonly product = input.required<Product>();
  protected readonly isSaved = computed(() => this.wishlist.has(this.product().id));

  protected toggleSaved(): void {
    this.wishlist.toggle(this.product().id);
  }

  protected addToBag(): void {
    this.cart.add(this.product());
    this.cart.isOpen.set(true);
  }
}
