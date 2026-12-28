import { fill, render } from '@shared/testing/render';
import { GiftOption } from './gift-option';

describe('GiftOption', () => {
  it('asks for a message only for a gift', async () => {
    const { fixture, element } = await render(GiftOption, { message: null, fee: 49 });
    const sent: (string | null)[] = [];
    fixture.componentInstance.changed.subscribe((value) => sent.push(value));
    expect(element.querySelector('textarea')).toBeNull();
    element.querySelector('input')!.click();
    fixture.componentRef.setInput('message', '');
    await fixture.whenStable();
    fill(element, 'textarea', 'Happy birthday');
    expect(sent).toEqual(['', 'Happy birthday']);
  });
});
