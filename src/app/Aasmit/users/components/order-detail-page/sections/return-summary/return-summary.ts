import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ReturnStatus } from '@modules/orders/components/return-status/return-status';
import { ReturnRequest } from '@modules/orders/models/return-request.model';
import { optionLabel } from '@shared/utils/product-variants';

@Component({
  selector: 'app-return-summary',
  imports: [DecimalPipe, ReturnStatus],
  templateUrl: './return-summary.html',
  styleUrl: './return-summary.css',
})
export class ReturnSummary {
  readonly request = input.required<ReturnRequest>();
  protected readonly optionLabel = optionLabel;
}
