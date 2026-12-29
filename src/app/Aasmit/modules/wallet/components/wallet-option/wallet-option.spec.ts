import { render } from '@shared/testing/render';
import { WalletOption } from './wallet-option';

describe('WalletOption', () => {
  it('is hidden without money', async () => {
    const { fixture, element } = await render(WalletOption, { balance: 0, used: 0 });
    expect(element.querySelector('input')).toBeNull();
    fixture.componentRef.setInput('balance', 500);
    await fixture.whenStable();
    const sent: boolean[] = [];
    fixture.componentInstance.changed.subscribe((value) => sent.push(value));
    element.querySelector('input')!.click();
    expect(sent).toEqual([true]);
  });
});
