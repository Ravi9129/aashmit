import { PostalAddress } from './order.model';
import { ReturnRequest, ReturnStatusId } from './return-request.model';

/** A return with what the team may do. */
export interface TeamReturn {
  request: ReturnRequest;
  storeName: string;
  /** Where the parcel is picked up. */
  address: PostalAddress;
  nextStatuses: ReturnStatusId[];
}

export interface ReturnStep {
  status: ReturnStatusId;
  /** Why it is not accepted. */
  reason?: string;
  /** Pieces that can be sold again, when the parcel was checked. */
  lines?: { returnLineId: number; goodQuantity: number }[];
}
