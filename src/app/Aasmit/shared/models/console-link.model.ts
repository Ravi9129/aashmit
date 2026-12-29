import { IconName } from '../components/icon/icon';

export interface ConsoleLink {
  icon: IconName;
  label: string;
  path: string;
  /** Heading above the first link of the group. Long menus use it. */
  group?: string;
}
