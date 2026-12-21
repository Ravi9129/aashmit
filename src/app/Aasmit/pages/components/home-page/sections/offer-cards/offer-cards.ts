import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Offer } from '@pages/models/home-content.model';
import { Icon } from '@shared/components/icon/icon';

@Component({
  selector: 'app-offer-cards',
  imports: [RouterLink, Icon],
  templateUrl: './offer-cards.html',
  styleUrl: './offer-cards.css',
})
export class OfferCards {
  readonly offers = input.required<readonly Offer[]>();
}
