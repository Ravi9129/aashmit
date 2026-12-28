import { clickText, fill, render } from '@shared/testing/render';
import { ArticlesPage } from './articles-page';

describe('ArticlesPage', () => {
  it('publishes an article', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ArticlesPage);
    const [title, summary] = element.querySelectorAll<HTMLInputElement>('form input');
    title.value = 'Rings for every day';
    summary.value = 'Small and simple.';
    [title, summary].forEach((field) => field.dispatchEvent(new Event('input')));
    fill(element, 'textarea', 'Text');
    clickText(element, 'Publish');
    await fixture.whenStable();
    expect(element.textContent).toContain('Small and simple.');
  });
});
