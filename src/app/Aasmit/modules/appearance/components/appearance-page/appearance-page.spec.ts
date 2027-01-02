import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { AppearanceService } from '../../services/appearance.service';
import { AppearancePage } from './appearance-page';

describe('AppearancePage', () => {
  it('saves a theme and a font', async () => {
    localStorage.clear();
    const { fixture, element } = await render(AppearancePage);
    clickText(element, 'Emerald');
    clickText(element, 'Nunito Sans');
    clickText(element, 'Large');
    await fixture.whenStable();
    expect(TestBed.inject(AppearanceService).appearance()).toMatchObject({
      colors: { main: '#0f5a43' },
      fontPairId: 'nunito-sans',
      textSize: 'large',
    });
    expect(element.textContent).toContain('Saved.');
    expect(element.querySelectorAll('[aria-pressed="true"]').length).toBe(3);
  });
});
