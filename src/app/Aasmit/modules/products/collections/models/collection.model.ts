/** Products that belong together, chosen by the master team. They can be from any category. */
export interface Collection {
  collectionId: number;
  /** Used in the address. Never changes. */
  slug: string;
  name: string;
  description: string;
  productIds: number[];
  isActive: boolean;
}

export type CollectionDraft = Pick<Collection, 'name' | 'description' | 'productIds'>;
