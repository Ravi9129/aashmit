/** The public side of a seller. */
export interface Store {
  sellerId: number;
  /** Used in the address. */
  slug: string;
  storeName: string;
  isOwnStore: boolean;
}
