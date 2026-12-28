import { TestBed } from '@angular/core/testing';
import { ArticleService } from './article.service';

describe('ArticleService', () => {
  it('publishes once for each title and can hide', () => {
    localStorage.clear();
    const service = TestBed.inject(ArticleService);
    const draft = { title: 'Wear a ring', summary: 's', text: 't', categorySlug: 'rings' };
    expect(service.publish(draft)).toBeNull();
    expect(service.publish(draft)).toContain('Another article');
    expect(service.published()[0].id).toBe('wear-a-ring');
    service.setPublished('wear-a-ring', false);
    expect(service.published().some(({ id }) => id === 'wear-a-ring')).toBe(false);
  });
});
