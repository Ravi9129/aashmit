import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { StoreDetailsForm } from './store-details-form';

describe('StoreDetailsForm', () => {
  const details = {
    legalName: 'Aasmit Test',
    address: '1 Test Road',
    jurisdictionCity: 'Pune',
    grievanceOfficer: 'Asha',
    supportEmail: 'help@aasmit.test',
  };

  it('keeps what is not changed', async () => {
    fakeApi().on('GET /store/details', details).on('PUT /master/details', details);
    const { fixture, element } = await render(StoreDetailsForm);
    fill(element, 'input', 'Aasmit Limited');
    clickText(element, 'Save company details');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/details')).toEqual([
      { ...details, legalName: 'Aasmit Limited' },
    ]);
  });

  it('cannot save before the details are there', async () => {
    fakeApi().on('GET /store/details', refuse(500, 'No.'));
    const { element } = await render(StoreDetailsForm);
    expect(element.querySelector<HTMLButtonElement>('button')!.disabled).toBe(true);
  });
});
