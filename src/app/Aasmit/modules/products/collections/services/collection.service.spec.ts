import { TestBed } from '@angular/core/testing';
import { CollectionService } from './collection.service';

describe('CollectionService', () => {
  it('gives every collection its own address and hides empty ones', () => {
    localStorage.clear();
    const service = TestBed.inject(CollectionService);
    const before = service.openCollections().length;
    service.add({ name: 'Monsoon', description: '', productIds: ['heavyweight-tee'] });
    service.add({ name: 'Monsoon', description: '', productIds: ['not-there'] });
    const ids = service.collections().map(({ id }) => id);
    expect(ids).toContain('monsoon');
    expect(new Set(ids).size).toBe(ids.length);
    expect(service.openCollections().length).toBe(before + 1);
    service.change('monsoon', { isActive: false });
    expect(service.openCollections().length).toBe(before);
  });
});
