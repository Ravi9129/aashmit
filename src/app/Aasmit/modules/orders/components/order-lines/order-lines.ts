import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { OrderLine } from '../../models/order.model';

/** Products of an order: picture, title, colour, size, quantity and price. */

@Component({
  selector: 'app-order-lines',
  imports: [DecimalPipe, ProductPicture, RouterLink],
  templateUrl: './order-lines.html',
  styleUrl: './order-lines.css',
})
export class OrderLines {
  readonly lines = input.required<readonly OrderLine[]>();
}
