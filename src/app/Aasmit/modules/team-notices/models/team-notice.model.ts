export type NoticeAudience = 'everyone' | 'seller' | 'vendor' | 'logistic';

export interface TeamNotice {
  teamNoticeId: number;
  audience: NoticeAudience;
  text: string;
  isActive: boolean;
  createdAt: string;
  /** How many people closed it. */
  closedCount: number;
}

export type TeamNoticeDetails = Pick<TeamNotice, 'audience' | 'text'>;
