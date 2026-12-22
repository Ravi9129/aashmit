import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { CourierService } from '../../services/courier.service';
import { CouriersPage } from './couriers-page';

describe('CouriersPage', () => {
  it('adds a courier and switches one off', async () => {
    localStorage.clear();
    const { fixture, element } = await render(CouriersPage);
    element.querySelector<HTMLInputElement>('[role=switch]')!.click();
    fill(element, 'form input', 'City Riders');
    clickText(element, 'Add courier');
    await fixture.whenStable();
    const names = TestBed.inject(CourierService)
      .activeCouriers()
      .map(({ name }) => name);
    expect(names).toEqual(['Sample Courier', 'City Riders']);
  });
});
