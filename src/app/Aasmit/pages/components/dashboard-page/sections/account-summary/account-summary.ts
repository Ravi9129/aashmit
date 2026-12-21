import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-account-summary',
  imports: [RouterLink],
  templateUrl: './account-summary.html',
  styleUrl: './account-summary.css',
})
export class AccountSummary {
  readonly orderCount = input.required<number>();
  readonly bagCount = input.required<number>();
  readonly savedCount = input.required<number>();
  readonly bagOpened = output<void>();
}
