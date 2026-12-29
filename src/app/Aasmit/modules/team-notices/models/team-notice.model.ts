export type NoticeAudience = 'everyone' | 'seller' | 'vendor' | 'logistic';

/** News from the master team, shown on top of the pages of a team. */
export interface TeamNotice {
  id: string;
  audience: NoticeAudience;
  text: string;
  isActive: boolean;
  createdOn: string;
  /** Accounts that closed it, as "role/account". */
  closedBy: string[];
}

export type TeamNoticeDetails = Pick<TeamNotice, 'audience' | 'text'>;
