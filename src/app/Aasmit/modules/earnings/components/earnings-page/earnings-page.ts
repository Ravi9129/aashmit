import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EarningsService } from '../../services/earnings.service';

/** The money of Aasmit in one table, for the master team. */
@Component({
  selector: 'app-earnings-page',
  imports: [ConsolePage, DecimalPipe],
  templateUrl: './earnings-page.html',
  styleUrl: './earnings-page.css',
})
export class EarningsPage {
  protected readonly abs = Math.abs;
  protected readonly periods = [
    { days: 30, label: '30 days' },
    { days: 90, label: '90 days' },
    { days: 365, label: '1 year' },
  ];
  protected readonly days = signal(30);
  protected readonly summary = inject(EarningsService).summary(this.days);
  protected readonly rows = computed(() => {
    const { ownSales, commission, sellerFees, charges, discounts, stockCost } =
      this.summary.value();
    return [
      { label: 'Sales of the Aasmit store', amount: ownSales },
      { label: 'Commission from sellers', amount: commission },
      { label: 'Order fees from sellers', amount: sellerFees },
      { label: 'Delivery, cash and gift packing charges', amount: charges },
      { label: 'Discounts on products of other sellers', amount: -discounts },
      { label: 'Stock received from vendors', amount: -stockCost },
    ];
  });
  protected readonly left = computed(() =>
    this.rows().reduce((sum, { amount }) => sum + amount, 0),
  );
}
