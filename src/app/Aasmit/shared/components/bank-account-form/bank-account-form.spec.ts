import { BankDetails } from '../../models/bank-account.model';
import { clickText, render } from '../../testing/render';
import { BankAccountForm } from './bank-account-form';

describe('BankAccountForm', () => {
  it('checks the account number and IFSC', async () => {
    const account = {
      id: 's1',
      holderName: 'Test',
      accountNumber: '12',
      ifsc: 'TEST0000001',
      isVerified: false,
    };
    const { fixture, element } = await render(BankAccountForm, { account });
    const saved: BankDetails[] = [];
    fixture.componentInstance.saved.subscribe((details) => saved.push(details));
    clickText(element, 'Save bank account');
    expect(saved).toEqual([]);
    fixture.componentRef.setInput('account', { ...account, accountNumber: '000000000001' });
    await fixture.whenStable();
    clickText(element, 'Save bank account');
    expect(saved).toEqual([
      { holderName: 'Test', accountNumber: '000000000001', ifsc: 'TEST0000001' },
    ]);
  });
});
