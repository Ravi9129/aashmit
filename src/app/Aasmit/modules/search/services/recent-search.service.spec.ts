import { TestBed } from '@angular/core/testing';
import { RecentSearchService } from './recent-search.service';

describe('RecentSearchService', () => {
  it('keeps the last searches once each', () => {
    localStorage.clear();
    const service = TestBed.inject(RecentSearchService);
    ['Ring', 'ring', 'a', 'b', 'c', 'd', 'e', 'f'].forEach((query) => service.add(query));
    expect(service.searches().length).toBe(6);
    service.clear();
    expect(service.searches()).toEqual([]);
  });
});
