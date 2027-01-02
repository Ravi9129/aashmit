import { clickText, render } from '@shared/testing/render';
import { FontPicker } from './font-picker';

describe('FontPicker', () => {
  it('gives the chosen font or size', async () => {
    const { fixture, element } = await render(FontPicker, {
      fontPairId: 'newsreader',
      textSize: 'normal',
    });
    const sent: object[] = [];
    fixture.componentInstance.changed.subscribe((changes) => sent.push(changes));
    clickText(element, 'Playfair');
    clickText(element, 'Small');
    expect(sent).toEqual([{ fontPairId: 'playfair' }, { textSize: 'small' }]);
  });
});
