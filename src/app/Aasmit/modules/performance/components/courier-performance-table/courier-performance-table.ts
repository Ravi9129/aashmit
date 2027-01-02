import { Component, inject, input } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PerformanceService } from '../../services/performance.service';

/** One line for each courier. */
@Component({
  selector: 'app-courier-performance-table',
  imports: [EmptyState],
  templateUrl: './courier-performance-table.html',
  styleUrl: './courier-performance-table.css',
})
export class CourierPerformanceTable {
  readonly scope = input.required<'delivery' | 'all'>();

  protected readonly couriers = inject(PerformanceService).couriers(this.scope);
}
