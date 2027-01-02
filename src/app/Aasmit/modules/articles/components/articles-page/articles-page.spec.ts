import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { ArticlesPage } from './articles-page';

describe('ArticlesPage', () => {
  it('publishes an article', async () => {
    const articles: object[] = [];
    fakeApi()
      .on('GET /master/articles', () => articles)
      .on('POST /master/articles', ({ body }: { body: object }) => {
        articles.push({
          ...body,
          articleId: 1,
          slug: 'rings',
          publishedAt: '2026-12-20T10:00:00Z',
        });
      });
    const { fixture, element } = await render(ArticlesPage);
    const [title, summary] = element.querySelectorAll<HTMLInputElement>('form input');
    title.value = 'Rings for every day';
    summary.value = 'Small and simple.';
    [title, summary].forEach((field) => field.dispatchEvent(new Event('input')));
    fill(element, 'textarea', 'Text');
    clickText(element, 'Publish');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/articles')).toEqual([
      {
        title: 'Rings for every day',
        summary: 'Small and simple.',
        text: 'Text',
        categorySlug: null,
        isPublished: true,
      },
    ]);
    expect(element.textContent).toContain('Rings for every day');
  });
});
