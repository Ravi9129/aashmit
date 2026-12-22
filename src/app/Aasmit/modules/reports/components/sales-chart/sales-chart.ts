import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { DaySales } from '../../models/report.model';

/** Sales of each day as columns. The same numbers are in the table below the chart. */

@Component({
  selector: 'app-sales-chart',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './sales-chart.html',
  styleUrl: './sales-chart.css',
})
export class SalesChart {
  readonly days = input.required<readonly DaySales[]>();
  protected readonly active = signal<DaySales | null>(null);
  protected readonly highest = computed(() =>
    Math.max(...this.days().map(({ amount }) => amount), 0),
  );

  protected height(amount: number): number {
    return this.highest() ? (amount / this.highest()) * 100 : 0;
  }
}
