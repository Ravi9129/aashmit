import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { StoreService } from '../../services/store.service';
import { FollowedStoresPage } from './followed-stores-page';

describe('FollowedStoresPage', () => {
  it('lists the stores of the shopper', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(StoreService).toggleFollow(
      TestBed.inject(SessionService).customerId(),
      'aasmit',
    );
    const { element } = await render(FollowedStoresPage);
    expect(element.querySelector('app-product-carousel')).not.toBeNull();
  });
});
