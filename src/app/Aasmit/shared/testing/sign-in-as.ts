import { TestBed } from '@angular/core/testing';
import { SignInResult } from '@shared/api/models/sign-in-result.model';
import { TokenService } from '@shared/api/services/token.service';
import { Session } from '@users/core/models/session.model';

type TestPerson = Partial<Session> & Pick<Session, 'role'>;

/** What the API answers after signing in. */
export function signInResult({
  role,
  name = 'Test person',
  accountId = '1',
  email = `${role}@aasmit.test`,
  isOwner = role === 'master',
  sections = [],
}: TestPerson): SignInResult {
  return {
    accessToken: `${role}-token`,
    accessTokenExpiresAt: new Date(Date.now() + 15 * 60_000).toISOString(),
    refreshToken: `${role}-refresh`,
    account: {
      // Older tests use words as numbers.
      accountId: accountId as unknown as number,
      role,
      fullName: name,
      email,
      isOwner,
      sections: [...sections],
    },
  };
}

/** Signs in without asking the API. */
export function signInAs(person: TestPerson): void {
  TestBed.inject(TokenService).save(signInResult(person));
}
