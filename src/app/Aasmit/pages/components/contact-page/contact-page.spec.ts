import { render } from '@shared/testing/render';
import { ContactPage } from './contact-page';

describe('ContactPage', () => {
  it('links to support and tracking', async () => {
    const { element } = await render(ContactPage);
    const links = [...element.querySelectorAll('li a')].map((link) => link.getAttribute('href'));
    expect(links).toContain('/support');
    expect(links).toContain('/track-order');
  });
});
