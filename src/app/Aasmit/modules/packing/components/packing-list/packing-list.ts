import { DatePipe } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamOrder } from '@modules/orders/models/team-order.model';

/** Orders with the same next step. Several can be moved at once. */
@Component({
  selector: 'app-packing-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './packing-list.html',
  styleUrl: './packing-list.css',
})
export class PackingList {
  readonly orders = input.required<readonly TeamOrder[]>();
  readonly actionLabel = input.required<string>();
  /** Address of the order pages. */
  readonly basePath = input.required<string>();
  /** Ids of the chosen orders. */
  readonly moved = output<string[]>();

  private readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly rows = computed(() =>
    this.orders().map(({ order, packBy, isLate }) => ({
      order,
      packBy,
      isLate,
      pieces: order.lines.reduce((sum, { quantity }) => sum + quantity, 0),
      isChosen: this.chosen().has(order.id),
    })),
  );
  protected readonly chosenIds = computed(() =>
    this.rows().flatMap(({ order, isChosen }) => (isChosen ? [order.id] : [])),
  );
  protected readonly isAllChosen = computed(
    () => this.rows().length > 0 && this.chosenIds().length === this.rows().length,
  );

  protected toggle(id: string): void {
    const chosen = new Set(this.chosen());
    if (!chosen.delete(id)) chosen.add(id);
    this.chosen.set(chosen);
  }

  protected toggleAll(): void {
    this.chosen.set(new Set(this.isAllChosen() ? [] : this.orders().map(({ order }) => order.id)));
  }

  protected move(): void {
    this.moved.emit(this.chosenIds());
    this.chosen.set(new Set());
  }
}
