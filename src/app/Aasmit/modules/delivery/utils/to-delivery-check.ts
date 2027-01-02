import { DeliveryCheck, DeliveryCheckAnswer } from '../models/delivery-check.model';

export const toDeliveryCheck = ({ pinCode, arrivesOn }: DeliveryCheckAnswer): DeliveryCheck =>
  arrivesOn
    ? { arrivesOn: new Date(arrivesOn) }
    : { problem: `We do not deliver to ${pinCode} yet.` };
