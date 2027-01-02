import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PinCodeService } from '@modules/delivery/services/pin-code.service';
import { QuickViewService } from '@modules/products/quick-view/services/quick-view.service';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';
import { OptionChoiceService } from '@modules/products/bag/services/option-choice.service';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { ProductPicture } from '../product-picture/product-picture';
import { ProductPrice } from '../product-price/product-price';

@Component({
  selector: 'app-product-card',
  imports: [DatePipe, Icon, ProductPicture, ProductPrice, RouterLink, StarRating],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  private readonly optionChoice = inject(OptionChoiceService);
  private readonly wishlist = inject(WishlistService);

  protected readonly quickView = inject(QuickViewService);

  readonly product = input.required<Product>();
  /** Colours the shopper filters by. The product opens with the first one. */
  readonly colors = input<readonly string[]>([]);

  protected readonly pageParams = computed(() => {
    const [color] = this.colors();
    return color ? { color } : undefined;
  });
  protected readonly isSaved = computed(() => this.wishlist.has(this.product().id));
  protected readonly arrivesOn = inject(PinCodeService).arrivesOn;
  protected readonly isSoldOut = computed(() => this.product().isInStock === false);

  protected toggleSaved(): void {
    this.wishlist.toggle(this.product());
  }

  /** A small window loads the colours and sizes. */
  protected addToBag(): void {
    this.optionChoice.choice.set({ productId: this.product().id, color: this.colors()[0] });
  }
}
