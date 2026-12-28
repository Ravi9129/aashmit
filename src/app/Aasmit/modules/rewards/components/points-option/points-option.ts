import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';

/** Tick box at checkout to pay a part with points. */
@Component({
  selector: 'app-points-option',
  imports: [DecimalPipe],
  templateUrl: './points-option.html',
  styleUrl: './points-option.css',
})
export class PointsOption {
  readonly balance = input.required<number>();
  /** Points taken off this order. */
  readonly used = input.required<number>();
  readonly changed = output<boolean>();
}
