import { Injectable, signal } from '@angular/core';
import { CodeCheck, OneTimeCode } from '../models/one-time-code.model';

const VALID_FOR = 10 * 60_000;
const RESEND_AFTER = 30_000;
const ATTEMPTS = 5;

/**
 * Codes that prove an email belongs to the person. Nothing is sent yet, so the page shows the
 * code. The backend must create, send and check the codes.
 */
@Injectable({ providedIn: 'root' })
export class OneTimeCodeService {
  private readonly codes = signal<Record<string, OneTimeCode | undefined>>({});

  codeFor(id: string): OneTimeCode | undefined {
    return this.codes()[id];
  }

  /** A new code replaces the old one. Too early, the old one stays. */
  send(id: string): void {
    const now = Date.now();
    if ((this.codeFor(id)?.resendAt ?? 0) > now) return;
    const random = crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000;
    this.set(id, {
      code: String(random).padStart(6, '0'),
      expiresAt: now + VALID_FOR,
      resendAt: now + RESEND_AFTER,
      attemptsLeft: ATTEMPTS,
    });
  }

  /** A right code works only once. */
  check(id: string, typed: string): CodeCheck {
    const current = this.codeFor(id);
    if (!current || current.expiresAt <= Date.now()) return 'expired';
    if (!current.attemptsLeft) return 'blocked';
    if (current.code === typed.trim()) {
      this.set(id, undefined);
      return 'right';
    }
    const attemptsLeft = current.attemptsLeft - 1;
    this.set(id, { ...current, attemptsLeft });
    return attemptsLeft ? 'wrong' : 'blocked';
  }

  private set(id: string, code: OneTimeCode | undefined): void {
    this.codes.update((codes) => ({ ...codes, [id]: code }));
  }
}
