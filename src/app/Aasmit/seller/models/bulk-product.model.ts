import { ProductDraft } from './product-draft.model';

/** One line of an uploaded product file. */
export interface BulkProductRow {
  /** Line number in the file, counted from 1. */
  line: number;
  name: string;
  /** Empty when the product can be added. */
  problems: string[];
  draft: ProductDraft;
}
