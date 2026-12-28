import { TestBed } from '@angular/core/testing';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { StoreService } from './store.service';

describe('StoreService', () => {
  it('follows and stops following a store', () => {
    localStorage.clear();
    const service = TestBed.inject(StoreService);
    service.toggleFollow('ravi', OWN_SELLER_ID);
    expect(service.isFollowing('ravi', OWN_SELLER_ID)).toBe(true);
    expect(service.followedBy('ravi').map(({ id }) => id)).toEqual([OWN_SELLER_ID]);
    service.toggleFollow('ravi', OWN_SELLER_ID);
    expect(service.followerCount(OWN_SELLER_ID)).toBe(0);
  });

  it('hides stores that may not sell', () => {
    localStorage.clear();
    expect(TestBed.inject(StoreService).storeById('meera-crafts')).toBeUndefined();
  });
});
