import { Component, input } from '@angular/core';
import { PostalAddress } from '../../models/order.model';

/** Name, address and phone number. */

@Component({
  selector: 'app-address-card',
  templateUrl: './address-card.html',
  styleUrl: './address-card.css',
})
export class AddressCard {
  readonly address = input.required<PostalAddress>();
}
