import { SizeGuideTable } from '../models/size-guide.model';

/** The table as text: one line for each row, values separated by commas. */
export const toSizeGuideText = ({ columns, rows }: SizeGuideTable): string =>
  [columns, ...rows].map((cells) => cells.join(', ')).join('\n');

/** The first line gives the headings. Empty lines are left out. */
export function readSizeGuide(text: string): SizeGuideTable {
  const [columns = [], ...rows] = text
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => line.split(',').map((cell) => cell.trim()));
  return { columns, rows };
}
