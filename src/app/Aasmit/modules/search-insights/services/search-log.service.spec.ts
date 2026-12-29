import { TestBed } from '@angular/core/testing';
import { SearchLogService } from './search-log.service';

describe('SearchLogService', () => {
  it('counts the same words together and puts failed searches first', () => {
    localStorage.clear();
    const service = TestBed.inject(SearchLogService);
    service.add('Hoodie', 4);
    service.add(' hoodie ', 4);
    service.add('saree', 0);
    expect(service.searches().map(({ id, count }) => [id, count])).toEqual([
      ['saree', 1],
      ['hoodie', 2],
    ]);
  });
});
