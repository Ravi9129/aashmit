import { NavLink } from '@shared/models/navigation.model';

export type HelpTopicId =
  | 'track'
  | 'cancel'
  | 'return'
  | 'refund'
  | 'receipt'
  | 'delivery'
  | 'payment'
  | 'size'
  | 'offers'
  | 'person';

export interface HelpTopic {
  id: HelpTopicId;
  label: string;
  /** Words that lead here, in English and in Hindi written with English letters. */
  words: readonly string[];
}

export interface HelpAnswer {
  text: string;
  links: NavLink[];
}

export interface HelpMessage {
  from: 'shopper' | 'store';
  text: string;
  links?: NavLink[];
}
