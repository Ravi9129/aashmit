import { DeliveryArea } from '../models/delivery-area.model';

/** Id of the area used when no other one fits. */
export const DEFAULT_AREA_ID = 'rest-of-india';

/** Sample days. Replace them with the times your couriers give you. */
export const SAMPLE_DELIVERY_AREAS: DeliveryArea[] = [
  { id: 'pune', name: 'Pune', pinPrefix: '411', days: 1, isActive: true },
  { id: 'mumbai', name: 'Mumbai', pinPrefix: '400', days: 2, isActive: true },
  { id: 'delhi', name: 'Delhi', pinPrefix: '110', days: 3, isActive: true },
  { id: 'bengaluru', name: 'Bengaluru', pinPrefix: '560', days: 3, isActive: true },
  { id: DEFAULT_AREA_ID, name: 'Rest of India', pinPrefix: '', days: 6, isActive: true },
];
