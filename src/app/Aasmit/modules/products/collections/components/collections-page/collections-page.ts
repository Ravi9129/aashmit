import { Component, inject } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreCollectionService } from '../../services/store-collection.service';
import { CollectionList } from '../collection-list/collection-list';

/** All collections of the store. */
@Component({
  selector: 'app-collections-page',
  imports: [CollectionList, EmptyState, PageHeader],
  templateUrl: './collections-page.html',
  styleUrl: './collections-page.css',
})
export class CollectionsPage {
  protected readonly collections = inject(StoreCollectionService).collections;
}
