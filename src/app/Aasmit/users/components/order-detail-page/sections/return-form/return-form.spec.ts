import { TestBed } from '@angular/core/testing';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { ReturnForm } from './return-form';

describe('ReturnForm', () => {
  it('needs at least one piece', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ReturnForm, { order: sampleOrder() });
    clickText(element, 'Send request');
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose at least one piece.');
    expect(TestBed.inject(ReturnRequestService).requests()).toEqual([]);
  });
});
