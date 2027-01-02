import { Injectable, signal } from '@angular/core';

export interface OptionChoice {
  productId: string;
  /** Colour to start with. */
  color?: string;
}

/** The product whose colour and size are being chosen for the bag. */
@Injectable({ providedIn: 'root' })
export class OptionChoiceService {
  readonly choice = signal<OptionChoice | null>(null);
}
