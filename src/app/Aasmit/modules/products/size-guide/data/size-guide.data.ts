import { SelectOption } from '@shared/models/select-option.model';
import { SizeGuideTable } from '../models/size-guide.model';

const TOPS: SizeGuideTable = {
  columns: ['Size', 'Chest', 'Length', 'Shoulder'],
  rows: [
    ['S', '102', '68', '44'],
    ['M', '107', '70', '46'],
    ['L', '112', '72', '48'],
    ['XL', '117', '74', '50'],
    ['XXL', '122', '76', '52'],
  ],
};

const TROUSERS: SizeGuideTable = {
  columns: ['Size', 'Waist', 'Hip', 'Inside leg'],
  rows: [
    ['28', '71', '94', '76'],
    ['30', '76', '99', '77'],
    ['32', '81', '104', '78'],
    ['34', '86', '109', '79'],
    ['36', '91', '114', '80'],
  ],
};

/** Sample measurements in centimetres. Replace with your real size chart before going live. Add a table here for a new kind of product. */
export const SIZE_GUIDES: Record<string, SizeGuideTable> = { tops: TOPS, trousers: TROUSERS };

export const SIZE_GUIDE_OPTIONS: SelectOption[] = [
  { value: '', label: 'No size guide' },
  { value: 'tops', label: 'Tops' },
  { value: 'trousers', label: 'Trousers' },
];
