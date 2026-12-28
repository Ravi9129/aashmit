import { TestBed } from '@angular/core/testing';
import { RecentSearchService } from './recent-search.service';
import { SearchSuggestionService } from './search-suggestion.service';

describe('SearchSuggestionService', () => {
  it('finds categories, brands and products, even with a typing mistake', () => {
    localStorage.clear();
    const service = TestBed.inject(SearchSuggestionService);
    const hints = (text: string) => service.suggest(text).map(({ hint }) => hint);
    expect(hints('')).toEqual([]);
    expect(hints('hood')).toEqual(expect.arrayContaining(['Category', '₹1,499']));
    expect(hints('aasm')).toContain('Brand');
    expect(service.suggest('neclace').map(({ path }) => path)).toContain(
      '/products/temple-pendant-necklace',
    );
    TestBed.inject(RecentSearchService).add('blue ring');
    expect(service.suggest('')[0]).toMatchObject({ queryParams: { q: 'blue ring' } });
  });
});
