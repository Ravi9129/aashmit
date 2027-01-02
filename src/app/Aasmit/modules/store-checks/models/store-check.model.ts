export type StoreCheckKind =
  'same-name' | 'big-discount' | 'category-off' | 'sold-out' | 'shopper-problems';

/** Something that may need a look. */
export interface StoreCheck {
  kind: StoreCheckKind;
  /** Number of the product, category or shopper. */
  recordId: number;
  title: string;
  text: string;
}
