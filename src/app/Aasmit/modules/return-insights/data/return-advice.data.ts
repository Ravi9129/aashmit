import { RETURN_REASONS } from '@modules/orders/models/return-request.model';

/** What usually helps against each reason. */
export const RETURN_ADVICE: Record<(typeof RETURN_REASONS)[number], string> = {
  'Wrong size or fit': 'Check the size guide and say how it fits in the description.',
  'Damaged or faulty': 'Check the pieces before packing and use a stronger parcel.',
  'Not as described': 'Compare the photos, colour and description with the real product.',
  'Wrong product received': 'Check colour and size against the pick list when you pack.',
  'Changed my mind': 'Nothing is wrong. More photos help shoppers to decide.',
};
