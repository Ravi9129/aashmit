import { Component, inject } from '@angular/core';
import { PerformanceService } from '../../services/performance.service';

/** One line for each vendor. */
@Component({
  selector: 'app-vendor-performance-table',
  templateUrl: './vendor-performance-table.html',
  styleUrl: './vendor-performance-table.css',
})
export class VendorPerformanceTable {
  protected readonly vendors = inject(PerformanceService).vendors();
}
