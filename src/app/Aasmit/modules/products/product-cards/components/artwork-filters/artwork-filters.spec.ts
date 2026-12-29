import { TestBed } from '@angular/core/testing';
import { ArtworkFilters } from './artwork-filters';

describe('ArtworkFilters', () => {
  it('defines the filters the product illustrations point to', async () => {
    const fixture = TestBed.createComponent(ArtworkFilters);
    await fixture.whenStable();
    const filters: Element[] = [...fixture.nativeElement.querySelectorAll('filter')];
    expect(filters.map((filter) => filter.id)).toEqual(['artwork-fabric', 'artwork-metal']);
  });
});
