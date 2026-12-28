import { Injectable, signal } from '@angular/core';

/** The product that is open in the quick view. */
@Injectable({ providedIn: 'root' })
export class QuickViewService {
  readonly productId = signal<string | null>(null);
}
