import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreService } from '../../services/store.service';
import { FollowButton } from '../follow-button/follow-button';

/** Stores the shopper follows, to open them again. */
@Component({
  selector: 'app-followed-stores-page',
  imports: [EmptyState, FollowButton, PageHeader, RouterLink],
  templateUrl: './followed-stores-page.html',
  styleUrl: './followed-stores-page.css',
})
export class FollowedStoresPage {
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly stores = inject(StoreService).followed;
}
