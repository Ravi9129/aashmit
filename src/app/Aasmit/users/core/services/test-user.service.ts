import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { TEST_PASSWORD, TEST_USERS } from '../data/test-users.data';
import { Session, UserRole } from '../models/session.model';
import { TestUser } from '../models/test-user.model';
import { testUserId } from '../utils/test-user-id';

/** Checks the test sign-in. Replace it with the API when the backend is ready. */
@Injectable({ providedIn: 'root' })
export class TestUserService {
  private readonly records = inject(LocalCollectionService).open<TestUser>(
    'test-users',
    TEST_USERS,
  );
  readonly users = this.records.all;

  find(role: UserRole, email: string, password: string): TestUser | undefined {
    const user = this.records.find(testUserId(role, email));
    return user?.password === password ? user : undefined;
  }

  isTaken(role: UserRole, email: string): boolean {
    return !!this.records.find(testUserId(role, email));
  }

  /** Returns false when the role already has an account with this email. */
  add(session: Session, email: string, password = TEST_PASSWORD): boolean {
    if (this.isTaken(session.role, email)) return false;
    this.records.save({
      ...session,
      id: testUserId(session.role, email),
      email: email.trim().toLowerCase(),
      password,
      description: 'Added in this browser',
    });
    return true;
  }

  remove(id: string): void {
    this.records.remove(id);
  }

  setPassword(role: UserRole, email: string, password: string): void {
    this.records.update(testUserId(role, email), { password });
  }
}
