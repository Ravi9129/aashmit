import { SELLER_ACCOUNTS } from '@seller/data/seller-accounts.data';
import { clickText, render } from '@shared/testing/render';
import { SellerDetails } from '../../models/seller-account.model';
import { SellerForm } from './seller-form';

describe('SellerForm', () => {
  it('checks the GSTIN and needs a department', async () => {
    const seller = { ...SELLER_ACCOUNTS[1], gstin: 'WRONG', departments: [] };
    const { fixture, element } = await render(SellerForm, { seller, actionLabel: 'Apply' });
    const saved: SellerDetails[] = [];
    fixture.componentInstance.saved.subscribe((details) => saved.push(details));
    clickText(element, 'Apply');
    await fixture.whenStable();
    expect(element.textContent).toContain('Check this: 15 letters');
    expect(element.textContent).toContain('Choose at least one.');
    fixture.componentRef.setInput('seller', { ...seller, gstin: '', departments: ['clothing'] });
    await fixture.whenStable();
    clickText(element, 'Apply');
    expect(saved[0].departments).toEqual(['clothing']);
  });
});
