export interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

export interface NavGroup {
  heading: string;
  links: NavLink[];
}

/** A navbar item that opens a wide menu. */
export interface NavMenu {
  label: string;
  path: string;
  description: string;
  allLabel: string;
  links: NavLink[];
}
