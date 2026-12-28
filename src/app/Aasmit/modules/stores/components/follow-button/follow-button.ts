import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '@users/core/services/session.service';
import { StoreService } from '../../services/store.service';

/** Follow or stop following. Shoppers without a session go to the sign-in page first. */
@Component({
  selector: 'app-follow-button',
  templateUrl: './follow-button.html',
  styleUrl: './follow-button.css',
})
export class FollowButton {
  private readonly store = inject(StoreService);
  private readonly router = inject(Router);
  private readonly customerId = inject(SessionService).customerId;
  readonly sellerId = input.required<string>();
  protected readonly isFollowing = computed(() =>
    this.store.isFollowing(this.customerId(), this.sellerId()),
  );

  protected toggle(): void {
    if (this.customerId()) this.store.toggleFollow(this.customerId(), this.sellerId());
    else void this.router.navigate(['/sign-in'], { queryParams: { returnUrl: this.router.url } });
  }
}
