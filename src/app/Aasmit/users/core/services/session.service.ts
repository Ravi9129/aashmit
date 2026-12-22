import { computed, inject, Injectable, signal } from '@angular/core';
import { StorageService } from '@shared/services/storage.service';
import { ROLE_HOME } from '../data/role-home.data';
import { Session, UserRole } from '../models/session.model';

const STORAGE_KEY = 'aasmit.sessions';

type Sessions = Partial<Record<UserRole, Session>>;

/**
 * Who is using the site. Every role has its own session, so a seller can also be signed in as a
 * shopper. This is only for showing the right pages: the backend must check the account on every
 * request.
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly storage = inject(StorageService);
  private readonly sessions = signal<Sessions>({});
  private isRestored = false;

  readonly customerId = computed(() => this.sessionOf('customer')?.accountId ?? '');
  readonly sellerId = computed(() => this.sessionOf('seller')?.accountId ?? '');
  readonly vendorId = computed(() => this.sessionOf('vendor')?.accountId ?? '');

  sessionOf(role: UserRole): Session | null {
    return this.sessions()[role] ?? null;
  }

  restore(): void {
    if (this.isRestored) return;
    this.isRestored = true;
    const stored = (this.storage.read(STORAGE_KEY) ?? {}) as Record<string, Partial<Session>>;
    const saved: Sessions = {};
    for (const role of Object.keys(ROLE_HOME) as UserRole[]) {
      const { name, accountId } = stored[role] ?? {};
      if (name && accountId) saved[role] = { role, name, accountId };
    }
    this.sessions.update((current) => ({ ...saved, ...current }));
  }

  signIn({ role, name, accountId }: Session): void {
    this.change({ [role]: { role, name, accountId } });
  }

  /** The other roles stay signed in. */
  signOut(role: UserRole): void {
    this.change({ [role]: undefined });
  }

  private change(changes: Sessions): void {
    this.restore();
    this.sessions.update((sessions) => ({ ...sessions, ...changes }));
    this.storage.write(STORAGE_KEY, this.sessions());
  }
}
