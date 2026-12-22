import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { TestOrderService } from '@modules/orders/services/test-order.service';
import { StorageService } from '@shared/services/storage.service';

/** Fills the site with test orders, or clears what this browser saved. */

@Component({
  selector: 'app-test-data-panel',
  templateUrl: './test-data-panel.html',
  styleUrl: './test-data-panel.css',
})
export class TestDataPanel {
  private readonly testOrder = inject(TestOrderService);
  private readonly storage = inject(StorageService);
  private readonly document = inject(DOCUMENT);
  protected readonly isAdded = this.testOrder.isAdded;
  protected readonly isClearing = signal(false);

  protected add(): void {
    this.testOrder.add();
  }

  protected clear(): void {
    this.storage.clear('aasmit.');
    this.document.defaultView?.location.reload();
  }
}
