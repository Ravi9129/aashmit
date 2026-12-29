import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductListing } from '@modules/products/product-list/components/product-listing/product-listing';
import { StarRating } from '@modules/reviews/components/star-rating/star-rating';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StoreService } from '../../services/store.service';
import { FollowButton } from '../follow-button/follow-button';

/** Products, rating and followers of one seller. */
@Component({
  selector: 'app-store-page',
  imports: [EmptyState, FollowButton, ProductListing, RouterLink, StarRating],
  templateUrl: './store-page.html',
  styleUrl: './store-page.css',
})
export class StorePage {
  private readonly store = inject(StoreService);
  /** From the address. */
  readonly sellerId = input.required<string>();
  readonly sort = input<string>();
  protected readonly summary = computed(() => this.store.storeById(this.sellerId()));
  protected readonly followers = computed(() => this.store.followerCount(this.sellerId()));
}
