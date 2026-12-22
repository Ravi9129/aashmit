import { StatusLabel } from '@shared/models/badge.model';
import { SupportTicketStatus } from '../models/support-ticket.model';

export const SUPPORT_STATUS_LABELS: Record<SupportTicketStatus, StatusLabel> = {
  open: { label: 'Waiting for Aasmit', tone: 'waiting' },
  answered: { label: 'Answered', tone: 'good' },
  closed: { label: 'Closed', tone: 'neutral' },
};
