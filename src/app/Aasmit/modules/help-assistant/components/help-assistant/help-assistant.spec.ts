import { clickText, fill, render } from '@shared/testing/render';
import { HelpAssistant } from './help-assistant';

describe('HelpAssistant', () => {
  it('answers a chosen and a typed question', async () => {
    localStorage.clear();
    const { fixture, element } = await render(HelpAssistant);
    clickText(element, 'Help');
    await fixture.whenStable();
    clickText(element, 'Offers and coupons');
    await fixture.whenStable();
    expect(element.querySelector('.message a')?.getAttribute('href')).toBe('/offers');
    fill(element, 'input', 'mera order kahan hai');
    clickText(element, 'Ask');
    await fixture.whenStable();
    expect(element.querySelectorAll('.own')).toHaveLength(2);
    expect(element.querySelector('.message:last-child a')?.getAttribute('href')).toBe(
      '/track-order',
    );
  });
});
