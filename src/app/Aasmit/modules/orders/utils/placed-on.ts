import { Order } from '../models/order.model';

/** ISO date and time of the order. */
export const placedOn = ({ events }: Order): string => events[0].on;
