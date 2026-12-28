import { inject, Injectable, Signal, signal } from '@angular/core';
import { StorageService } from './storage.service';

export interface StoredRecord {
  id: string;
}

/** One saved change. `after` is null when the record was removed. */
export interface CollectionChange {
  collection: string;
  id: string;
  before: object | undefined;
  after: object | null;
}

/**
 * A list of records kept in the browser. Only records that differ from the starting data are
 * saved, so editing a data file still shows up. `null` marks a removed record.
 */
export class LocalCollection<T extends StoredRecord> {
  private changes: Record<string, T | null> = {};
  private readonly records;
  readonly all: Signal<readonly T[]>;

  constructor(
    private readonly key: string,
    private readonly seed: readonly T[],
    private readonly storage: StorageService,
    private readonly report: (id: string, before: T | undefined, after: T | null) => void,
  ) {
    this.records = signal<readonly T[]>(seed);
    this.all = this.records.asReadonly();
  }

  find(id: string): T | undefined {
    return this.records().find((record) => record.id === id);
  }

  /** Adds the record, or replaces the one with the same id. */
  save(record: T): void {
    this.change(record.id, record);
  }

  update(id: string, changes: Partial<T>): void {
    const record = this.find(id);
    if (record) this.change(id, { ...record, ...changes });
  }

  remove(id: string): void {
    this.change(id, null);
  }

  restore(): void {
    const stored = this.storage.read(this.key);
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      this.changes = stored as Record<string, T | null>;
      this.refresh();
    }
  }

  private change(id: string, record: T | null): void {
    const before = this.find(id);
    this.changes = { ...this.changes, [id]: record };
    // Only starting records need a mark that they were removed.
    if (!record && !this.seed.some((item) => item.id === id)) delete this.changes[id];
    this.storage.write(this.key, this.changes);
    this.refresh();
    this.report(id, before, record);
  }

  private refresh(): void {
    const seedIds = new Set(this.seed.map((record) => record.id));
    const changed = this.seed.map((record) =>
      record.id in this.changes ? this.changes[record.id] : record,
    );
    const added = Object.entries(this.changes).flatMap(([id, record]) =>
      seedIds.has(id) ? [] : [record],
    );
    this.records.set([...changed, ...added].filter((record) => record !== null));
  }
}

/** Opens the browser collections. When the API arrives, each service stops using this. */
@Injectable({ providedIn: 'root' })
export class LocalCollectionService {
  private readonly storage = inject(StorageService);
  private readonly collections: { restore(): void }[] = [];
  private readonly listeners = new Set<(change: CollectionChange) => void>();
  private isRestored = false;

  open<T extends StoredRecord>(name: string, seed: readonly T[]): LocalCollection<T> {
    const collection = new LocalCollection<T>(
      `aasmit.${name}`,
      seed,
      this.storage,
      (id, before, after) =>
        this.listeners.forEach((listen) => listen({ collection: name, id, before, after })),
    );
    this.collections.push(collection);
    if (this.isRestored) collection.restore();
    return collection;
  }

  /** Hears about every saved change. Returns a function that stops it. */
  onChange(listener: (change: CollectionChange) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Called after the first browser render, so server and browser markup match. */
  restoreAll(): void {
    if (this.isRestored) return;
    this.isRestored = true;
    this.collections.forEach((collection) => collection.restore());
  }
}
