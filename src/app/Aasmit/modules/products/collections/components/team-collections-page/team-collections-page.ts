import { Component, inject, signal } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { CollectionDraft, CollectionService } from '../../services/collection.service';
import { CollectionEditor } from '../collection-editor/collection-editor';

/** The master team puts products together for an occasion or a theme. */
@Component({
  selector: 'app-team-collections-page',
  imports: [CollectionEditor, ConsolePage, ToggleField],
  templateUrl: './team-collections-page.html',
  styleUrl: './team-collections-page.css',
})
export class TeamCollectionsPage {
  protected readonly collection = inject(CollectionService);
  protected readonly products = inject(CatalogService).products;
  /** The collection that is being changed. */
  protected readonly editingId = signal<string | null>(null);

  protected change(id: string, draft: CollectionDraft): void {
    this.collection.change(id, draft);
    this.editingId.set(null);
  }
}
