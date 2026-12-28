import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { ArticleService } from '../../services/article.service';
import { ArticleListPage } from './article-list-page';

describe('ArticleListPage', () => {
  it('links to every published article', async () => {
    localStorage.clear();
    TestBed.inject(ArticleService).setPublished('layer-a-hoodie', false);
    const { element } = await render(ArticleListPage);
    const links = [...element.querySelectorAll('h2 a')].map((link) => link.getAttribute('href'));
    expect(links).toContain('/style-guide/necklace-and-neckline');
    expect(links).not.toContain('/style-guide/layer-a-hoodie');
  });
});
