import { inject, Injectable } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ReviewService } from '@modules/reviews/services/review.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { StoreFollow } from '../models/store-follow.model';

export interface StoreSummary {
  id: string;
  name: string;
  products: Product[];
  /** Average of all product reviews, or 0 without reviews. */
  rating: number;
  reviewCount: number;
}

/** The public side of a seller. */
@Injectable({ providedIn: 'root' })
export class StoreService {
  private readonly catalog = inject(CatalogService);
  private readonly review = inject(ReviewService);
  private readonly seller = inject(SellerAccountService);
  private readonly follows = inject(LocalCollectionService).open<StoreFollow>('store-follows', []);

  /** Undefined for a store that shoppers may not see, or that has nothing to sell. */
  storeById(sellerId: string): StoreSummary | undefined {
    const products = this.catalog.products().filter((product) => product.sellerId === sellerId);
    const seller = this.seller.sellerById(sellerId);
    if (!seller || !products.length) return undefined;
    const ratings = products.map(({ id }) => this.review.summary(id));
    const reviewCount = ratings.reduce((sum, { count }) => sum + count, 0);
    const stars = ratings.reduce((sum, { average, count }) => sum + average * count, 0);
    return {
      id: sellerId,
      name: seller.storeName,
      products,
      rating: reviewCount ? Math.round((stars / reviewCount) * 10) / 10 : 0,
      reviewCount,
    };
  }

  followedBy(customerId: string): StoreSummary[] {
    return this.follows
      .all()
      .filter((follow) => follow.customerId === customerId)
      .flatMap(({ sellerId }) => this.storeById(sellerId) ?? []);
  }

  followerCount(sellerId: string): number {
    return this.follows.all().filter((follow) => follow.sellerId === sellerId).length;
  }

  isFollowing(customerId: string, sellerId: string): boolean {
    return !!this.follows.find(this.followId(customerId, sellerId));
  }

  toggleFollow(customerId: string, sellerId: string): void {
    const id = this.followId(customerId, sellerId);
    if (this.follows.find(id)) this.follows.remove(id);
    else this.follows.save({ id, customerId, sellerId });
  }

  private followId(customerId: string, sellerId: string): string {
    return `${customerId}:${sellerId}`;
  }
}
