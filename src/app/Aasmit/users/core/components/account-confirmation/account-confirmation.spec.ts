import { render } from '@shared/testing/render';
import { AccountConfirmation } from './account-confirmation';

describe('AccountConfirmation', () => {
  it('leads to the next page', async () => {
    const { element } = await render(AccountConfirmation, {
      heading: 'Done',
      text: 'Your account is ready.',
      actionLabel: 'Go on',
      path: '/checkout?step=1',
    });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/checkout?step=1');
  });
});
