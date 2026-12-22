import { SelectOption } from '@shared/models/select-option.model';

/** One filter box above a product list. */
export interface Facet {
  /** Name in the address, such as `color` in ?color=Maroon. */
  key: string;
  label: string;
  value: string;
  options: SelectOption[];
}
