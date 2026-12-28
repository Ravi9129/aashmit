import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';

/** Gift packing with a message. The message is null when it is not a gift. */
@Component({
  selector: 'app-gift-option',
  imports: [DecimalPipe],
  templateUrl: './gift-option.html',
  styleUrl: './gift-option.css',
})
export class GiftOption {
  readonly message = input.required<string | null>();
  readonly fee = input.required<number>();
  readonly changed = output<string | null>();
}
