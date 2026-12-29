import { ArtworkKind } from '@shared/models/product.model';

/** Drawings a category can use until it has a photo. */
export const ARTWORK_KIND_OPTIONS: { value: ArtworkKind; label: string }[] = [
  { value: 'parcel', label: 'Parcel (fits everything)' },
  { value: 'hoodie', label: 'Hoodie' },
  { value: 'sweatshirt', label: 'Sweatshirt' },
  { value: 'jacket', label: 'Jacket' },
  { value: 'shirt', label: 'Shirt' },
  { value: 't-shirt', label: 'T-shirt' },
  { value: 'joggers', label: 'Joggers' },
  { value: 'chinos', label: 'Chinos' },
  { value: 'co-ord', label: 'Co-ord' },
  { value: 'necklace', label: 'Necklace' },
  { value: 'earrings', label: 'Earrings' },
  { value: 'ring', label: 'Ring' },
  { value: 'bangles', label: 'Bangles' },
];
