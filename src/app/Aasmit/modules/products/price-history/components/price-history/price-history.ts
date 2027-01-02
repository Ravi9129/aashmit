import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { PriceHistoryService } from '../../services/price-history.service';

/** Earlier prices of a product. Shown only after the price changed once. */
@Component({
  selector: 'app-price-history',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './price-history.html',
  styleUrl: './price-history.css',
})
export class PriceHistoryList {
  readonly product = input.required<Product>();
  /** Newest first. */
  protected readonly points = inject(PriceHistoryService).points(() => this.product().id).value;
  protected readonly lowest = computed(() => Math.min(...this.points().map(({ price }) => price)));
}
