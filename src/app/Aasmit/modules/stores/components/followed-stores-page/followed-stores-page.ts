import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCarousel } from '@modules/products/product-cards/components/product-carousel/product-carousel';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
import { StoreService } from '../../services/store.service';
import { FollowButton } from '../follow-button/follow-button';

/** Stores the shopper follows, with their newest products. */
@Component({
  selector: 'app-followed-stores-page',
  imports: [EmptyState, FollowButton, PageHeader, ProductCarousel, RouterLink],
  templateUrl: './followed-stores-page.html',
  styleUrl: './followed-stores-page.css',
})
export class FollowedStoresPage {
  private readonly store = inject(StoreService);
  private readonly customerId = inject(SessionService).customerId;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly stores = computed(() => this.store.followedBy(this.customerId()));
}
