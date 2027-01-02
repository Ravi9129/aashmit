import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { BulkRequestService } from '../../services/bulk-request.service';
import { BulkOrderPage } from './bulk-order-page';

describe('BulkOrderPage', () => {
  it('needs a phone number and enough pieces', async () => {
    localStorage.clear();
    const { fixture, element } = await render(BulkOrderPage);
    const requests = TestBed.inject(BulkRequestService).requests;
    fill(element, 'input', 'Asha');
    fill(element, 'textarea', '40 maroon T-shirts');
    fill(element, 'input[type="number"]', '5');
    clickText(element, 'Ask for a price');
    await fixture.whenStable();
    expect(requests()).toEqual([]);
    expect(element.textContent).toContain('Enter 20 or more.');
    fill(element, 'input[type="number"]', '40');
    fill(element, 'input[type="tel"]', '9000000000');
    clickText(element, 'Ask for a price');
    await fixture.whenStable();
    expect(requests()[0]).toMatchObject({ name: 'Asha', pieces: 40, status: 'new' });
    expect(element.textContent).toContain('We got your request');
  });
});
