import { Component, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { Collection, CollectionDraft } from '../../models/collection.model';
import { CollectionService } from '../../services/collection.service';
import { CollectionEditor } from '../collection-editor/collection-editor';

/** The master team puts products together for an occasion or a theme. */
@Component({
  selector: 'app-team-collections-page',
  imports: [CollectionEditor, ConsolePage, ToggleField],
  templateUrl: './team-collections-page.html',
  styleUrl: './team-collections-page.css',
})
export class TeamCollectionsPage {
  private readonly collection = inject(CollectionService);
  protected readonly collections = this.collection.list();
  protected readonly action = new ApiAction();
  /** The collection that is being changed. */
  protected readonly editingId = signal<number | null>(null);

  protected add(draft: CollectionDraft): Promise<void> {
    return this.save(() => this.collection.add(draft));
  }

  protected change(collection: Collection, changes: Partial<Collection>): Promise<void> {
    return this.save(() => this.collection.change(collection, changes));
  }

  protected remove({ collectionId }: Collection): Promise<void> {
    return this.save(() => this.collection.remove(collectionId));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    if (await this.action.run(work)) this.editingId.set(null);
    this.collections.reload();
  }
}
