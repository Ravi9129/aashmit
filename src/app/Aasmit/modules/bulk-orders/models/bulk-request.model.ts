export type BulkRequestStatus = 'new' | 'contacted' | 'closed';

/** Someone wants many pieces, for a company, a team or a wedding. */
export interface BulkRequest {
  bulkRequestId: number;
  name: string;
  company: string;
  phone: string;
  email: string;
  pieces: number;
  neededBy: string | null;
  text: string;
  status: BulkRequestStatus;
  requestedAt: string;
}

export type BulkRequestDetails = Omit<
  BulkRequest,
  'bulkRequestId' | 'status' | 'requestedAt' | 'neededBy'
> & { neededBy: string };
