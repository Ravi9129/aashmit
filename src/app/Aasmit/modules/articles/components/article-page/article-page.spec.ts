import { render } from '@shared/testing/render';
import { ArticlePage } from './article-page';

describe('ArticlePage', () => {
  it('shows the paragraphs and products', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ArticlePage, { articleId: 'layer-a-hoodie' });
    expect(element.querySelectorAll('article.panel p').length).toBe(4);
    expect(element.querySelector('app-product-card')).not.toBeNull();
    fixture.componentRef.setInput('articleId', 'nothing');
    await fixture.whenStable();
    expect(element.textContent).toContain('not available');
  });
});
