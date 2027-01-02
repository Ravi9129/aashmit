import { Component, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { Product } from '@shared/models/product.model';
import { Collection } from '../../models/collection.model';
import { CollectionDraft } from '../../services/collection.service';

/** Name, text and products of a collection, new or saved. */
@Component({
  selector: 'app-collection-editor',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './collection-editor.html',
  styleUrl: './collection-editor.css',
})
export class CollectionEditor {
  readonly products = input.required<readonly Product[]>();
  /** The collection to change. Without it a new one is made. */
  readonly collection = input<Collection>();
  readonly saved = output<CollectionDraft>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(40)]],
    description: ['', [Validators.required, Validators.maxLength(120)]],
  });
  /** In the order they were ticked, which is the order on the page. */
  protected readonly productIds = signal<readonly string[]>([]);
  protected readonly isEmpty = signal(false);

  constructor() {
    effect(() => this.fill(this.collection()));
  }

  protected toggle(id: string): void {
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
