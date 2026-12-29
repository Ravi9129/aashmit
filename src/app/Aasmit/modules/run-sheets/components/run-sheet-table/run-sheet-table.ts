import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderStatus } from '@modules/orders/components/order-status/order-status';
import { RunSheet } from '../../models/run-sheet.model';

/** The stops of one courier, with what to collect. */
@Component({
  selector: 'app-run-sheet-table',
  imports: [DecimalPipe, OrderStatus, RouterLink],
  templateUrl: './run-sheet-table.html',
  styleUrl: './run-sheet-table.css',
})
export class RunSheetTable {
  readonly sheet = input.required<RunSheet>();
}
