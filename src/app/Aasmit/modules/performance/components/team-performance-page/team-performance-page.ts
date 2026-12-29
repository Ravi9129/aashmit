import { Component } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { CourierPerformanceTable } from '../courier-performance-table/courier-performance-table';
import { SellerPerformanceTable } from '../seller-performance-table/seller-performance-table';
import { VendorPerformanceTable } from '../vendor-performance-table/vendor-performance-table';

/** Sellers, couriers and vendors side by side, for the master team. */
@Component({
  selector: 'app-team-performance-page',
  imports: [ConsolePage, CourierPerformanceTable, SellerPerformanceTable, VendorPerformanceTable],
  templateUrl: './team-performance-page.html',
  styleUrl: './team-performance-page.css',
})
export class TeamPerformancePage {}
