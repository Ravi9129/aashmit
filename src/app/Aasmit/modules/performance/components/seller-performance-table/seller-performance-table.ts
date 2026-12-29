import { Component, computed, inject } from '@angular/core';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { PERFORMANCE_LIMITS } from '../../data/performance-limits.data';
import { SellerPerformanceService } from '../../services/seller-performance.service';

/** One line for each approved seller, with the problems marked. */
@Component({
  selector: 'app-seller-performance-table',
  templateUrl: './seller-performance-table.html',
  styleUrl: './seller-performance-table.css',
})
export class SellerPerformanceTable {
  private readonly performance = inject(SellerPerformanceService);
  private readonly seller = inject(SellerAccountService);

  protected readonly limits = PERFORMANCE_LIMITS;
  protected readonly rows = computed(() =>
    this.seller
      .sellers()
      .filter(({ status }) => status === 'approved' || status === 'suspended')
      .map(({ id, storeName }) => ({ id, storeName, ...this.performance.of(id) }))
      .sort((a, b) => b.orders - a.orders),
  );
}
