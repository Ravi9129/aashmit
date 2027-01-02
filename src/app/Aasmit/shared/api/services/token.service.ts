import { HttpBackend, HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { StorageService } from '@shared/services/storage.service';
import { UserRole } from '@users/core/models/session.model';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { ApiAccount, SignInResult } from '../models/sign-in-result.model';
import { isApiStatus } from '../utils/api-error';

const KEY_PREFIX = 'aasmit.sign-in.';
const ROLES: readonly UserRole[] = ['customer', 'seller', 'vendor', 'logistic', 'master'];

type Accounts = Partial<Record<UserRole, ApiAccount>>;
/** Renewed a little early, so a token does not end on its way to the API. */
const SPARE_TIME = 30_000;

/** Keeps the sign-in of every role in this browser and renews it in time. */
@Injectable({ providedIn: 'root' })
export class TokenService {
  private readonly storage = inject(StorageService);
  // Past the interceptors, because they wait for this service.
  private readonly http = new HttpClient(inject(HttpBackend));
  private readonly renewals = new Map<UserRole, Promise<string | null>>();
  private readonly signedIn = signal<Accounts>({});
  private isRestored = false;

  /** Who is signed in, for each role. Empty until `restore`. */
  readonly accounts = this.signedIn.asReadonly();

  /** Called in the browser after the first render, so server and browser markup match. */
  restore(): void {
    if (this.isRestored) return;
    this.isRestored = true;
    this.refreshAccounts();
    // Signing in or out in another tab counts here too.
    addEventListener('storage', ({ key }) => {
      if (!key || key.startsWith(KEY_PREFIX)) this.refreshAccounts();
    });
  }

  /** Always from the storage, because another tab may have renewed or ended the sign-in. */
  read(role: UserRole): SignInResult | null {
    const saved = this.storage.read(KEY_PREFIX + role) as Partial<SignInResult> | null;
    return saved?.accessToken && saved.refreshToken && saved.account
      ? (saved as SignInResult)
      : null;
  }

  save(result: SignInResult): void {
    this.storage.write(KEY_PREFIX + result.account.role, result);
    this.refreshAccounts();
  }

  remove(role: UserRole): void {
    this.storage.clear(KEY_PREFIX + role);
    this.refreshAccounts();
  }

  /** A token that works now, or null when this role must sign in again. */
  async accessToken(role: UserRole): Promise<string | null> {
    const saved = this.read(role);
    if (!saved) return null;
    return this.isFresh(saved) ? saved.accessToken : this.renew(role, saved.accessToken);
  }

  /** `refused` is the token that no longer works. Several requests share one renewal. */
  renew(role: UserRole, refused: string): Promise<string | null> {
    const running = this.renewals.get(role);
    if (running) return running;
    const renewal = this.inOneTab(role, () => this.askNewToken(role, refused)).finally(() =>
      this.renewals.delete(role),
    );
    this.renewals.set(role, renewal);
    return renewal;
  }

  private async askNewToken(role: UserRole, refused: string): Promise<string | null> {
    const saved = this.read(role);
    if (!saved) return null;
    // Another tab was faster.
    if (saved.accessToken !== refused && this.isFresh(saved)) return saved.accessToken;
    try {
      const { refreshToken } = saved;
      const result = await firstValueFrom(
        this.http.post<SignInResult>(`${environment.apiUrl}/auth/refresh`, { refreshToken }),
      );
      // Signed out in the meantime: do not sign in again.
      if (!this.read(role)) return null;
      this.save(result);
      return result.accessToken;
    } catch (error) {
      // Only a clear "no" ends the sign-in. Without internet it stays.
      if (!isApiStatus(error, 400) && !isApiStatus(error, 401)) throw error;
      this.remove(role);
      return null;
    }
  }

  private refreshAccounts(): void {
    this.signedIn.set(
      Object.fromEntries(
        ROLES.flatMap((role) => {
          const account = this.read(role)?.account;
          return account ? [[role, account]] : [];
        }),
      ),
    );
  }

  private isFresh({ accessTokenExpiresAt }: SignInResult): boolean {
    return Date.parse(accessTokenExpiresAt) - SPARE_TIME > Date.now();
  }

  /** A refresh token works once, so two tabs must not use the same one. */
  private async inOneTab<T>(role: UserRole, work: () => Promise<T>): Promise<T> {
    return globalThis.navigator?.locks
      ? await navigator.locks.request(KEY_PREFIX + role, work)
      : work();
  }
}
