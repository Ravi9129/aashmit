import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { ArticlePage } from './article-page';

describe('ArticlePage', () => {
  it('shows the paragraphs and products', async () => {
    fakeApi().on('GET /store/articles/layer-a-hoodie', {
      articleId: 1,
      slug: 'layer-a-hoodie',
      title: 'Layer a hoodie',
      summary: 'For cold evenings.',
      text: 'One.\n\nTwo.\n\nThree.',
      categorySlug: 'hoodies',
      isPublished: true,
      publishedAt: '2026-12-20T10:00:00Z',
    });
    const { fixture, element } = await render(ArticlePage, { articleId: 'layer-a-hoodie' });
    // Three paragraphs and the date.
    expect(element.querySelectorAll('article.panel p').length).toBe(4);
    expect(element.querySelector('app-product-card')).not.toBeNull();
    fixture.componentRef.setInput('articleId', 'nothing');
    await fixture.whenStable();
    expect(element.textContent).toContain('not available');
  });
});
