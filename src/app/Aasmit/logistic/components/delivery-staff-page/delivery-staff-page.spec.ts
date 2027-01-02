import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { TestUserService } from '@users/core/services/test-user.service';
import { DeliveryStaffPage } from './delivery-staff-page';

describe('DeliveryStaffPage', () => {
  it('adds a person once and removes the person again', async () => {
    localStorage.clear();
    const users = TestBed.inject(TestUserService);
    const { fixture, element } = await render(DeliveryStaffPage);
    const add = async () => {
      fill(element, 'input:not([type="email"])', 'Test Courier');
      fill(element, 'input[type="email"]', 'courier@aasmit.test');
      clickText(element, 'Add person');
      await fixture.whenStable();
    };
    await add();
    expect(users.isTaken('logistic', 'courier@aasmit.test')).toBe(true);
    await add();
    expect(element.textContent).toContain('already has a delivery account');
    element.querySelector<HTMLButtonElement>('[aria-label="Remove Test Courier"]')!.click();
    await fixture.whenStable();
    clickText(element, 'Yes, remove');
    await fixture.whenStable();
    expect(users.isTaken('logistic', 'courier@aasmit.test')).toBe(false);
  });
});
