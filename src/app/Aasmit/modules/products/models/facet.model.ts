import { SelectOption } from '@shared/models/select-option.model';

/** One filter menu above a product list. Several values can be chosen. */
export interface Facet {
  /** Name in the address, such as `color` in ?color=Maroon,Navy. */
  key: string;
  label: string;
  values: readonly string[];
  options: SelectOption[];
}
