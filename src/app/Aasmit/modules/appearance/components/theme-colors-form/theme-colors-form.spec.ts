import { clickText, fill, render } from '@shared/testing/render';
import { THEMES } from '../../data/themes.data';
import { ThemeColors } from '../../models/store-appearance.model';
import { ThemeColorsForm } from './theme-colors-form';

describe('ThemeColorsForm', () => {
  it('refuses a main colour that is too light', async () => {
    const { fixture, element } = await render(ThemeColorsForm, { colors: THEMES[0].colors });
    const sent: ThemeColors[] = [];
    fixture.componentInstance.saved.subscribe((colors) => sent.push(colors));
    fill(element, 'input', '#ffc0cb');
    clickText(element, 'Use these colours');
    await fixture.whenStable();
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('too light');
    fill(element, 'input', '#123456');
    clickText(element, 'Use these colours');
    expect(sent).toEqual([{ ...THEMES[0].colors, main: '#123456' }]);
  });
});
