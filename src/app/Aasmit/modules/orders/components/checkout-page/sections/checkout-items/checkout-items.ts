import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ProductPicture } from '@modules/products/components/product-picture/product-picture';
import { CartItem } from '@modules/products/models/cart-item.model';
import { optionLabel, pictureOf } from '@shared/utils/product-variants';

/** Short list of the bag. */

@Component({
  selector: 'app-checkout-items',
  imports: [DecimalPipe, ProductPicture],
  templateUrl: './checkout-items.html',
  styleUrl: './checkout-items.css',
})
export class CheckoutItems {
  readonly items = input.required<readonly CartItem[]>();
  protected readonly optionLabel = optionLabel;
  protected readonly pictureOf = pictureOf;
}
