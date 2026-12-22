/** Someone who helps the owner. Opens only the chosen parts of the master area. */
export interface StaffMember {
  id: string;
  name: string;
  email: string;
  /** Paths from the master menu, for example `/master/orders`. */
  sections: string[];
  isActive: boolean;
}

export type StaffDetails = Pick<StaffMember, 'name' | 'email' | 'sections'>;
