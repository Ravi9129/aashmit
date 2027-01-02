/** How a piece of clothing fits, told by buyers. */
export const FIT_ANSWERS = [
  { id: 'small', label: 'Smaller than expected', summary: 'say it is smaller than expected' },
  { id: 'true', label: 'True to size', summary: 'say it is true to size' },
  { id: 'large', label: 'Larger than expected', summary: 'say it is larger than expected' },
] as const;

export type FitAnswerId = (typeof FIT_ANSWERS)[number]['id'];
