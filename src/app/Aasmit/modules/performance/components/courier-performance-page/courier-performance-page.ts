import { Component } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { CourierPerformanceTable } from '../courier-performance-table/courier-performance-table';

/** For the logistic team. */
@Component({
  selector: 'app-courier-performance-page',
  imports: [ConsolePage, CourierPerformanceTable],
  templateUrl: './courier-performance-page.html',
  styleUrl: './courier-performance-page.css',
})
export class CourierPerformancePage {}
