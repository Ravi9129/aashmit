import { ROLE_HOME } from '../data/role-home.data';
import { UserRole } from '../models/session.model';

const TEAM_PAGE = /^\/(seller|vendor|logistic|master)(\/|\?|$)/;

const base = (role: UserRole) => (role === 'customer' ? '' : ROLE_HOME[role]);

/** Every role signs in on its own page. */
export const signInPath = (role: UserRole): string => `${base(role)}/sign-in`;
export const forgotPasswordPath = (role: UserRole): string => `${base(role)}/forgot-password`;

/** Where to go after signing in: only pages of this site that belong to the role. */
export function pathAfterSignIn(role: UserRole, returnUrl?: string): string {
  const home = ROLE_HOME[role];
  if (!returnUrl?.startsWith('/') || /^\/[/\\]/.test(returnUrl)) return home;
  const isOwnPage =
    role === 'customer' ? !TEAM_PAGE.test(returnUrl) : TEAM_PAGE.exec(returnUrl)?.[1] === role;
  return isOwnPage ? returnUrl : home;
}
