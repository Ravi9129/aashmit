import { Component, inject } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { CourierPerformanceService } from '../../services/courier-performance.service';

/** One line for each courier. */
@Component({
  selector: 'app-courier-performance-table',
  imports: [EmptyState],
  templateUrl: './courier-performance-table.html',
  styleUrl: './courier-performance-table.css',
})
export class CourierPerformanceTable {
  protected readonly couriers = inject(CourierPerformanceService).couriers;
}
