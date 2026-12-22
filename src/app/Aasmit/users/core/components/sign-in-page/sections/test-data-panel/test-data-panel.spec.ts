import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { clickText, render } from '@shared/testing/render';
import { TestDataPanel } from './test-data-panel';

describe('TestDataPanel', () => {
  it('adds the test orders once', async () => {
    localStorage.clear();
    const { fixture, element } = await render(TestDataPanel);
    clickText(element, 'Add test orders');
    await fixture.whenStable();
    expect(element.querySelector('button')!.disabled).toBe(true);
    expect(TestBed.inject(OrderService).orders().length).toBe(6);
  });

  it('asks before it clears', async () => {
    const { fixture, element } = await render(TestDataPanel);
    clickText(element, 'Clear everything');
    await fixture.whenStable();
    expect(element.textContent).toContain('This removes the bag');
  });
});
