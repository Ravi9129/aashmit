import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { StaffService } from '../../services/staff.service';
import { StaffPage } from './staff-page';

describe('StaffPage', () => {
  it('changes what a member may open', async () => {
    localStorage.clear();
    const { fixture, element } = await render(StaffPage);
    expect(element.textContent).toContain('Orders, Returns');
    clickText(element, 'Change access');
    await fixture.whenStable();
    clickText(element, 'Accounts');
    await fixture.whenStable();
    clickText(element, 'Save access');
    await fixture.whenStable();
    expect(TestBed.inject(StaffService).memberById('sample-staff')?.sections).toContain(
      '/master/payouts',
    );
    expect(element.textContent).toContain('Seller payouts');
  });
});
