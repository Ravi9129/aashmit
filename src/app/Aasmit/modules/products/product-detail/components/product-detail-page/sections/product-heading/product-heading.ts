import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { DealCountdown } from '@modules/deals/components/deal-countdown/deal-countdown';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { ReviewService } from '@modules/reviews/services/review.service';
import { PriceHistoryList } from '@modules/products/price-history/components/price-history/price-history';
import { PopularityService } from '@modules/products/popularity/services/popularity.service';
import { Product } from '@shared/models/product.model';
import { ProductPrice } from '@modules/products/product-cards/components/product-price/product-price';

/** Brand, title, rating and price. */

@Component({
  selector: 'app-product-heading',
  imports: [DealCountdown, PriceHistoryList, ProductPrice, RouterLink, StarRating],
  templateUrl: './product-heading.html',
  styleUrl: './product-heading.css',
})
export class ProductHeading {
  private readonly brandService = inject(BrandService);
  private readonly review = inject(ReviewService);

  readonly product = input.required<Product>();
  protected readonly brand = computed(() => this.brandService.brandById(this.product().brandId));
  private readonly popularity = inject(PopularityService);
  protected readonly boughtLately = computed(() => this.popularity.boughtLately(this.product().id));
  protected readonly rating = computed(() => this.review.summary(this.product().id));
}
