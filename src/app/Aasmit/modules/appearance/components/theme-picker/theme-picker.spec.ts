import { clickText, render } from '@shared/testing/render';
import { THEMES } from '../../data/themes.data';
import { ThemeColors } from '../../models/store-appearance.model';
import { ThemePicker } from './theme-picker';

describe('ThemePicker', () => {
  it('marks the theme in use and gives the chosen one', async () => {
    const { fixture, element } = await render(ThemePicker, { colors: THEMES[0].colors });
    const sent: ThemeColors[] = [];
    fixture.componentInstance.chosen.subscribe((colors) => sent.push(colors));
    expect(element.querySelector('[aria-pressed="true"]')?.textContent).toContain('Aasmit maroon');
    clickText(element, 'Plum');
    expect(sent).toEqual([THEMES[3].colors]);
  });
});
