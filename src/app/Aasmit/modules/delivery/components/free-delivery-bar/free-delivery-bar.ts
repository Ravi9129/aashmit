import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

/** How far the bag is from free delivery. */
@Component({
  selector: 'app-free-delivery-bar',
  imports: [DecimalPipe],
  templateUrl: './free-delivery-bar.html',
  styleUrl: './free-delivery-bar.css',
})
export class FreeDeliveryBar {
  readonly subtotal = input.required<number>();
  readonly freeFrom = input.required<number>();
  protected readonly missing = computed(() => Math.max(this.freeFrom() - this.subtotal(), 0));
  protected readonly percent = computed(() =>
    this.freeFrom() ? Math.min((this.subtotal() / this.freeFrom()) * 100, 100) : 100,
  );
}
