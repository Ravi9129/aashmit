import { UserRole } from '@users/core/models/session.model';

const TEAM_AREA = /^\/(customer|seller|vendor|logistic|master)(\/|\?|$)/;

/** Whose sign-in an address of the API needs, by its first part. Shop pages need none. */
export function roleOfApiPath(path: string): UserRole | null {
  return (TEAM_AREA.exec(path)?.[1] as UserRole | undefined) ?? null;
}
