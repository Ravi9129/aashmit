export type BadgeTone = 'neutral' | 'waiting' | 'good' | 'bad';

/** How a status is shown to people. */
export interface StatusLabel {
  label: string;
  tone: BadgeTone;
}
