import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DealCountdown } from '@modules/deals/components/deal-countdown/deal-countdown';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { PriceHistoryList } from '@modules/products/price-history/components/price-history/price-history';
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
  readonly product = input.required<Product>();
}
