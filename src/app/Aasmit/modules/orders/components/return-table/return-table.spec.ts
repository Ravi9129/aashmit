import { TestBed } from '@angular/core/testing';
import { clickText } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { OrderService } from '../../services/order.service';
import { ReturnRequestService } from '../../services/return-request.service';
import { deliver, sampleOrder } from '../../testing/sample-order';
import { ReturnTable } from './return-table';

describe('ReturnTable', () => {
  it('offers only the steps of this area', async () => {
    localStorage.clear();
    stubDialog();
    const orders = TestBed.inject(OrderService);
    const returns = TestBed.inject(ReturnRequestService);
    orders.place(sampleOrder());
    deliver(orders);
    returns.request(orders.orderById('AAS-TEST')!, {
      lines: [{ ...sampleOrder().lines[0] }],
      reason: 'Damaged or faulty',
      note: '',
      resolution: 'refund',
    });
    const fixture = TestBed.createComponent(ReturnTable);
    const element: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('allowedSteps', ['approved', 'rejected']);
    fixture.componentRef.setInput('requests', returns.requests());
    await fixture.whenStable();
    clickText(element, 'Accept');
    fixture.componentRef.setInput('requests', returns.requests());
    await fixture.whenStable();
    expect(element.textContent).toContain('waiting for pickup');
    expect(element.querySelector('td button')).toBeNull();
  });
});
