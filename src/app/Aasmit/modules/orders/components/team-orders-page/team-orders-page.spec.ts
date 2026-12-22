import { TestBed } from '@angular/core/testing';
import { OrderService } from '../../services/order.service';
import { sampleOrder } from '../../testing/sample-order';
import { TeamOrdersPage } from './team-orders-page';

describe('TeamOrdersPage', () => {
  it('lists the orders of the area', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder());
    const fixture = TestBed.createComponent(TeamOrdersPage);
    const inputs = { heading: 'Orders', scope: 'all', basePath: '/master/orders' };
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('AAS-TEST');
  });
});
