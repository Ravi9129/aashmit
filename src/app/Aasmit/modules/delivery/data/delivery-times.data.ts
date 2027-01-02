import { DeliveryTimeId } from '../models/delivery-choice.model';

export const DELIVERY_TIMES: Record<DeliveryTimeId, string> = {
  any: 'Any time',
  morning: '9 am to 1 pm',
  afternoon: '1 pm to 5 pm',
  evening: '5 pm to 9 pm',
};

/** The shopper can wait this many days longer. */
export const MAX_LATER_DAYS = 6;
