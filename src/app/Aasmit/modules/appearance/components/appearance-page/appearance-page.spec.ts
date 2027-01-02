import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { AppearancePage } from './appearance-page';

describe('AppearancePage', () => {
  it('saves a theme, a font and a text size', async () => {
    const newsreader = {
      fontPairId: 1,
      name: 'Newsreader',
      headingFont: 'N',
      textFont: 'N',
      headingWeight: 500,
    };
    const nunito = { ...newsreader, fontPairId: 2, name: 'Nunito Sans' };
    const colors = { mainColor: '#0f5a43', accentColor: '#c08a4a', backgroundColor: '#ffffff' };
    const appearance = {
      ...colors,
      mainColor: '#7a0f2e',
      fontPair: newsreader,
      textSize: 'normal',
      logoUrl: null,
      lightLogoUrl: null,
      tagline: '',
    };
    fakeApi()
      .on('GET /store/appearance', appearance)
      .on('GET /master/appearance', appearance)
      .on('GET /master/appearance/choices', {
        themes: [{ themeId: 1, name: 'Emerald', ...colors }],
        fontPairs: [newsreader, nunito],
      })
      .on('PUT /master/appearance', appearance);
    const { fixture, element } = await render(AppearancePage);
    for (const label of ['Emerald', 'Nunito Sans', 'Large']) {
      clickText(element, label);
      await fixture.whenStable();
      expect(element.textContent).toContain('Saved.');
    }
    const [theme, font, size] = fakeApi().bodies('PUT /master/appearance');
    expect(theme).toMatchObject({ ...colors, fontPairId: 1 });
    expect(font).toMatchObject({ fontPairId: 2 });
    expect(size).toMatchObject({ textSize: 'large' });
  });
});
