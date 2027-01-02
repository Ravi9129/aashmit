import { Component, computed, inject, input } from '@angular/core';
import { StoreOfferService } from '@modules/offers/services/store-offer.service';

/** In the bag: the saving now and how many pieces are missing for the next one. */
@Component({
  selector: 'app-quantity-offer-progress',
  templateUrl: './quantity-offer-progress.html',
  styleUrl: './quantity-offer-progress.css',
})
export class QuantityOfferProgress {
  private readonly offer = inject(StoreOfferService);
  readonly pieces = input.required<number>();
  protected readonly reached = computed(() => this.offer.bestFor(this.pieces()));
  protected readonly next = computed(() => this.offer.nextFor(this.pieces()));
}
