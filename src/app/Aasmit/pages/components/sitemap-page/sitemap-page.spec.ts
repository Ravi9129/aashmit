import { render } from '@shared/testing/render';
import { SitemapPage } from './sitemap-page';

describe('SitemapPage', () => {
  it('lists the pages', async () => {
    const { element } = await render(SitemapPage);
    expect(element.querySelectorAll('section').length).toBeGreaterThan(3);
  });
});
