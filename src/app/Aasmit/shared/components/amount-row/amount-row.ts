import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

/** A few money totals side by side. */

@Component({
  selector: 'app-amount-row',
  imports: [DecimalPipe],
  templateUrl: './amount-row.html',
  styleUrl: './amount-row.css',
})
export class AmountRow {
  readonly amounts = input.required<readonly { label: string; value: number }[]>();
}
