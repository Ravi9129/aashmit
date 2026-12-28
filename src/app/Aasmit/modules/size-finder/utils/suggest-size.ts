import { sizeGuideFor } from '@modules/clothing/data/size-guide.data';

/** Room between the body and a top, in centimetres. */
const ROOM = 8;

/** Smallest size that fits. Null when the body measure is outside the size guide. */
export function suggestSize(categorySlug: string, bodyMeasure: number): string | null {
  const { columns, rows } = sizeGuideFor(categorySlug);
  const needed = columns[1] === 'Waist' ? bodyMeasure : bodyMeasure + ROOM;
  // Much smaller than the smallest size would be far too loose.
  if (needed < Number(rows[0][1]) - 14) return null;
  return rows.find((row) => Number(row[1]) >= needed)?.[0] ?? null;
}
