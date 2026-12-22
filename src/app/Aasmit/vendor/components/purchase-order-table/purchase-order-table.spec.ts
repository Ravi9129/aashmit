import { TestBed } from '@angular/core/testing';
import { clickText } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { PurchaseOrderService } from '../../services/purchase-order.service';
import { PurchaseOrderTable } from './purchase-order-table';

describe('PurchaseOrderTable', () => {
  it('shows a vendor only the steps of a vendor', async () => {
    localStorage.clear();
    stubDialog();
    const service = TestBed.inject(PurchaseOrderService);
    const fixture = TestBed.createComponent(PurchaseOrderTable);
    const element: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('allowedSteps', ['accepted', 'declined', 'dispatched']);
    for (const label of ['Accept', 'Mark as sent']) {
      fixture.componentRef.setInput('orders', service.purchaseOrders());
      await fixture.whenStable();
      clickText(element, label);
    }
    fixture.componentRef.setInput('orders', service.purchaseOrders());
    await fixture.whenStable();
    expect(element.textContent).toContain('On the way');
    expect(element.querySelector('td button')).toBeNull();
  });
});
