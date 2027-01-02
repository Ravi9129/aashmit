import { SelectOption } from '@shared/models/select-option.model';

export interface FacetOption extends SelectOption {
  /** Products left when this is chosen together with the other filters. */
  count: number;
  /** Shown as a dot next to the name of a colour. */
  swatch?: string;
}

/** One filter beside a product list. Several values can be chosen. */
export interface Facet {
  /** Name in the address, such as `color` in ?color=Maroon,Navy. */
  key: string;
  label: string;
  values: readonly string[];
  options: FacetOption[];
}
