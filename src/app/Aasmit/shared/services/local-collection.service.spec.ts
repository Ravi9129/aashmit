import { TestBed } from '@angular/core/testing';
import { LocalCollectionService } from './local-collection.service';

describe('LocalCollectionService', () => {
  const seed = [
    { id: 'a', name: 'First' },
    { id: 'b', name: 'Second' },
  ];

  beforeEach(() => localStorage.clear());

  it('saves changes, additions and removals, and restores them', () => {
    const list = TestBed.inject(LocalCollectionService).open('things', seed);
    list.update('a', { name: 'Changed' });
    list.save({ id: 'c', name: 'Added' });
    list.remove('b');
    const expected = [
      { id: 'a', name: 'Changed' },
      { id: 'c', name: 'Added' },
    ];
    expect(list.all()).toEqual(expected);

    TestBed.resetTestingModule();
    const service = TestBed.inject(LocalCollectionService);
    const reopened = service.open('things', seed);
    expect(reopened.all()).toEqual(seed);
    service.restoreAll();
    expect(reopened.all()).toEqual(expected);
    expect(service.open('things', seed).all()).toEqual(expected);
  });
});
