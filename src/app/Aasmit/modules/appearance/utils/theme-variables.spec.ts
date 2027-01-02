import { THEMES } from '../data/themes.data';
import { themeProblem, themeVariables } from './theme-variables';

describe('themeVariables', () => {
  it('leaves the first theme to styles.css and sets every colour of the others', () => {
    expect(themeVariables(THEMES[0].colors)).toEqual({});
    expect(themeVariables(THEMES[1].colors)).toMatchObject({ '--color-brand': '#0f5a43' });
  });

  it('accepts only colours that can be read', () => {
    expect(THEMES.map(({ colors }) => themeProblem(colors))).toEqual(THEMES.map(() => null));
    const { colors } = THEMES[0];
    expect(themeProblem({ ...colors, main: '#ffb0c0' })).toContain('main colour');
    expect(themeProblem({ ...colors, accent: '#402010' })).toContain('highlight');
    expect(themeProblem({ ...colors, background: '#505050' })).toContain('page colour');
  });
});
