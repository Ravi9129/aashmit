import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Order } from '@pages/models/account.model';
import { SectionHeading } from '@shared/components/section-heading/section-heading';

@Component({
  selector: 'app-recent-orders',
  imports: [DatePipe, DecimalPipe, SectionHeading],
  templateUrl: './recent-orders.html',
  styleUrl: './recent-orders.css',
})
export class RecentOrders {
  readonly orders = input.required<readonly Order[]>();
}
