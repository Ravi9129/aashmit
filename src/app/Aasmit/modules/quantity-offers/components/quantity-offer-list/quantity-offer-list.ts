import { Component, inject } from '@angular/core';
import { StoreOfferService } from '@modules/offers/services/store-offer.service';

/** Buy more, save more: every step of the offer. */
@Component({
  selector: 'app-quantity-offer-list',
  templateUrl: './quantity-offer-list.html',
  styleUrl: './quantity-offer-list.css',
})
export class QuantityOfferList {
  protected readonly offers = inject(StoreOfferService).quantityOffers;
}
