import { render } from '@shared/testing/render';
import { SupportPage } from './support-page';

describe('SupportPage', () => {
  it('has the form for a question', async () => {
    localStorage.clear();
    const { element } = await render(SupportPage);
    expect(element.textContent).toContain('How can we help?');
  });
});
