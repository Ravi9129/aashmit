import { UserRole } from '../models/session.model';

/** One email can have an account for each role. */
export function testUserId(role: UserRole, email: string): string {
  return `${role}:${email.trim().toLowerCase()}`;
}
