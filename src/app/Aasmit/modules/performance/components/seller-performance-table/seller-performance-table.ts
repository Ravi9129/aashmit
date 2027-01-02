import { Component, inject } from '@angular/core';
import { PerformanceService } from '../../services/performance.service';

/** One line for each approved seller, with the problems marked. */
@Component({
  selector: 'app-seller-performance-table',
  templateUrl: './seller-performance-table.html',
  styleUrl: './seller-performance-table.css',
})
export class SellerPerformanceTable {
  protected readonly sellers = inject(PerformanceService).sellers();
}
