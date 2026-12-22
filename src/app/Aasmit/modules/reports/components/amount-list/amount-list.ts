import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { NamedAmount } from '../../models/report.model';

/** Names with their amount, biggest first. */

@Component({
  selector: 'app-amount-list',
  imports: [DecimalPipe],
  templateUrl: './amount-list.html',
  styleUrl: './amount-list.css',
})
export class AmountList {
  readonly heading = input.required<string>();
  readonly items = input.required<readonly NamedAmount[]>();
  /** What `count` means, for example "pieces". */
  readonly unit = input.required<string>();
}
