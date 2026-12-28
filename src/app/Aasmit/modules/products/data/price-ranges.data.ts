import { SelectOption } from '@shared/models/select-option.model';
import { PriceRange } from '../models/product-filter.model';

/** Value in the address, label and limits of each price filter. */
export const PRICE_RANGES: (SelectOption & { range: PriceRange })[] = [
  { value: '0-500', label: 'Up to ₹500', range: { from: 0, to: 500 } },
  { value: '501-1000', label: '₹501 to ₹1,000', range: { from: 501, to: 1000 } },
  { value: '1001-1500', label: '₹1,001 to ₹1,500', range: { from: 1001, to: 1500 } },
  { value: '1501-2000', label: '₹1,501 to ₹2,000', range: { from: 1501, to: 2000 } },
  { value: '2001', label: 'Above ₹2,000', range: { from: 2001, to: Infinity } },
];
