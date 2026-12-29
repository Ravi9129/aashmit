import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';

/** Tick box at checkout to pay with the wallet. */
@Component({
  selector: 'app-wallet-option',
  imports: [DecimalPipe],
  templateUrl: './wallet-option.html',
  styleUrl: './wallet-option.css',
})
export class WalletOption {
  readonly balance = input.required<number>();
  /** Taken from the wallet for this order. */
  readonly used = input.required<number>();
  readonly changed = output<boolean>();
}
