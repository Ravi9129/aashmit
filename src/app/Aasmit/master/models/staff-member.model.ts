/** Someone who helps the owner. Opens only the chosen parts of the master area. */
export interface StaffMember {
  accountId: number;
  fullName: string;
  email: string;
  /** Names of the rights, for example `orders` or `vendor-bills`. */
  sections: string[];
  isActive: boolean;
}

export type StaffDetails = Pick<StaffMember, 'fullName' | 'email' | 'sections'>;
