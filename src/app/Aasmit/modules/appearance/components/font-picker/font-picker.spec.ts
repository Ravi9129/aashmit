import { clickText, render } from '@shared/testing/render';
import { FontPicker } from './font-picker';

describe('FontPicker', () => {
  it('gives the chosen font or size', async () => {
    const newsreader = {
      fontPairId: 1,
      name: 'Newsreader',
      headingFont: 'N',
      textFont: 'N',
      headingWeight: 500,
    };
    const playfair = { ...newsreader, fontPairId: 2, name: 'Playfair' };
    const { fixture, element } = await render(FontPicker, {
      pairs: [newsreader, playfair],
      fontPairId: 1,
      textSize: 'normal',
    });
    const sent: object[] = [];
    fixture.componentInstance.changed.subscribe((changes) => sent.push(changes));
    clickText(element, 'Playfair');
    clickText(element, 'Small');
    expect(sent).toEqual([{ fontPair: playfair }, { textSize: 'small' }]);
  });
});
