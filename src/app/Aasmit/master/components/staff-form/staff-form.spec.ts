import { clickText, fill, render } from '@shared/testing/render';
import { StaffDetails } from '../../models/staff-member.model';
import { StaffForm } from './staff-form';

describe('StaffForm', () => {
  it('needs a name and an email', async () => {
    const { fixture, element } = await render(StaffForm);
    const saved: StaffDetails[] = [];
    fixture.componentInstance.saved.subscribe((details) => saved.push(details));
    clickText(element, 'Add staff member');
    fill(element, 'input', 'Asha');
    fill(element, 'input[type=email]', 'asha@aasmit.test');
    clickText(element, 'Add staff member');
    expect(saved).toEqual([{ fullName: 'Asha', email: 'asha@aasmit.test', sections: [] }]);
  });
});
