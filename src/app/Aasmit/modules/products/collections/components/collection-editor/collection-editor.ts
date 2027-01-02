import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { CatalogService } from '../../../catalog/services/catalog.service';
import { Collection, CollectionDraft } from '../../models/collection.model';

/** Name, text and products of a collection, new or saved. */
@Component({
  selector: 'app-collection-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './collection-editor.html',
  styleUrl: './collection-editor.css',
})
export class CollectionEditor {
  /** The collection to change. Without it a new one is made. */
  readonly collection = input<Collection>();
  readonly saved = output<CollectionDraft>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(40)]],
    description: ['', [Validators.required, Validators.maxLength(120)]],
  });
  protected readonly words = signal('');
  /** The API sends at most 100 at once. With more products, the search finds the others. */
  private readonly found = inject(CatalogService).list(() => ({
    words: this.words() || undefined,
    pageSize: 100,
  }));
  protected readonly products = computed(() =>
    this.found.value().items.map(({ productId, name }) => ({ productId: productId!, name })),
  );
  /** In the order they were ticked, which is the order on the page. */
  protected readonly productIds = signal<readonly number[]>([]);
  protected readonly isEmpty = signal(false);

  constructor() {
    effect(() => this.fill(this.collection()));
  }

  protected toggle(id: number): void {
    this.isEmpty.set(false);
    this.productIds.update((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );
  }

  protected save(): void {
    this.form.markAllAsTouched();
    this.isEmpty.set(!this.productIds().length);
    if (this.form.invalid || this.isEmpty()) return;
    this.saved.emit({ ...this.form.getRawValue(), productIds: [...this.productIds()] });
    if (!this.collection()) this.fill();
  }

  private fill(collection?: Collection): void {
    this.form.reset({
      name: collection?.name ?? '',
      description: collection?.description ?? '',
    });
    this.productIds.set(collection?.productIds ?? []);
  }
}
