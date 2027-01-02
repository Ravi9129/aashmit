import { clickText, fill, render } from '@shared/testing/render';
import { LogoEditor } from './logo-editor';

describe('LogoEditor', () => {
  it('goes back to the built-in logo and saves the line', async () => {
    const { fixture, element } = await render(LogoEditor, {
      appearance: { logoUrl: 'data:,logo', lightLogoUrl: null, tagline: 'Old' },
    });
    const sent: object[] = [];
    fixture.componentInstance.changed.subscribe((changes) => sent.push(changes));
    clickText(element, 'Remove');
    fill(element, 'form input', ' New line ');
    clickText(element, 'Save line');
    expect(sent).toEqual([{ logoUrl: null }, { tagline: 'New line' }]);
  });
});
