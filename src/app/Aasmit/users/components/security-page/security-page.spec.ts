import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '../../core/data/test-users.data';
import { SessionService } from '../../core/services/session.service';
import { SecurityPage } from './security-page';

describe('SecurityPage', () => {
  it('asks again before it closes the account', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const { fixture, element } = await render(SecurityPage);
    clickText(element, 'Close account');
    await fixture.whenStable();
    clickText(element, 'Yes, close it for good');
    await fixture.whenStable();
    expect(element.querySelector('[role=alert]')?.textContent).toContain('sample account');
    expect(TestBed.inject(SessionService).customerId()).toBe('sample-shopper');
  });
});
