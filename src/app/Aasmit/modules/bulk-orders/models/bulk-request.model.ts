export type BulkRequestStatus = 'new' | 'contacted' | 'closed';

/** Someone wants many pieces, for a company, a team or a wedding. */
export interface BulkRequest {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  pieces: number;
  neededBy: string;
  text: string;
  status: BulkRequestStatus;
  requestedOn: string;
}

export type BulkRequestDetails = Omit<BulkRequest, 'id' | 'status' | 'requestedOn'>;
