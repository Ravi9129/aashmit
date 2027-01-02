import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { PinCodeService } from '@modules/delivery/services/pin-code.service';
import { PromotionService } from '@modules/promotions/services/promotion.service';
import { QuickViewService } from '@modules/products/quick-view/services/quick-view.service';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { ReviewService } from '@modules/reviews/services/review.service';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';
import { totalStock } from '@shared/utils/product-variants';
import { CartService } from '@modules/products/bag/services/cart.service';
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
  private readonly cart = inject(CartService);
  private readonly optionChoice = inject(OptionChoiceService);
  private readonly wishlist = inject(WishlistService);
  private readonly brand = inject(BrandService);
  private readonly review = inject(ReviewService);

  protected readonly quickView = inject(QuickViewService);

  readonly product = input.required<Product>();
  /** Colours the shopper filters by. The card shows the first one that the product has. */
  readonly colors = input<readonly string[]>([]);
  protected readonly shownColor = computed(() =>
    this.product().colors.find(({ name }) => this.colors().includes(name)),
  );
  protected readonly pageParams = computed(() => {
    const color = this.shownColor()?.name;
    return color ? { color } : undefined;
  });
  protected readonly isSaved = computed(() => this.wishlist.has(this.product().id));
  protected readonly brandName = computed(
    () => this.brand.brandById(this.product().brandId)?.name ?? '',
  );
  private readonly promotion = inject(PromotionService);
  protected readonly isSponsored = computed(() => this.promotion.isActive(this.product().id));
  protected readonly rating = computed(() => this.review.summary(this.product().id));
  protected readonly arrivesOn = inject(PinCodeService).arrivesOn;
  protected readonly isSoldOut = computed(() => !totalStock(this.product()));
  /** With several colours or sizes a small window asks for the choice. */
  protected readonly hasOptions = computed(() => this.product().variants.length > 1);

  protected toggleSaved(): void {
    this.wishlist.toggle(this.product().id);
  }

  protected addToBag(): void {
    if (this.hasOptions()) {
      this.optionChoice.choice.set({
        productId: this.product().id,
        color: this.shownColor()?.name,
      });
      return;
    }
    this.cart.add(this.product());
    this.cart.isOpen.set(true);
  }
}
