import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { SellerCompanyDetails } from '../../models/seller-company.model';
import { sampleCompany } from '../../testing/sample-company';
import { SellerForm } from './seller-form';

describe('SellerForm', () => {
  it('checks the GSTIN and needs a department', async () => {
    fakeApi().on('GET /store/departments/all', [
      { departmentId: 1, slug: 'clothing', label: 'Clothing' },
    ]);
    const seller = sampleCompany({ gstin: 'WRONG', departmentIds: [] });
    const { fixture, element } = await render(SellerForm, { seller, actionLabel: 'Apply' });
    const saved: SellerCompanyDetails[] = [];
    fixture.componentInstance.saved.subscribe((details) => saved.push(details));
    clickText(element, 'Apply');
    await fixture.whenStable();
    expect(element.textContent).toContain('Check this: 15 letters');
    expect(element.textContent).toContain('Choose at least one.');
    fixture.componentRef.setInput('seller', { ...seller, gstin: '' });
    await fixture.whenStable();
    element.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    clickText(element, 'Apply');
    expect(saved[0].departmentIds).toEqual([1]);
  });
});
