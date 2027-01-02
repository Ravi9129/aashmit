/** Products that belong together, chosen by the master team. They can be from any category. */
export interface Collection {
  /** Used in the address. Never changes. */
  id: string;
  name: string;
  description: string;
  productIds: string[];
  isActive: boolean;
}
