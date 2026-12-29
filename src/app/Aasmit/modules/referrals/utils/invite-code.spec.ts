import { inviteCode } from './invite-code';

describe('inviteCode', () => {
  it('is short, stable and different for each account', () => {
    expect(inviteCode('sample-shopper')).toMatch(/^[A-Z0-9]{7}$/);
    expect(inviteCode('sample-shopper')).toBe(inviteCode('sample-shopper'));
    expect(inviteCode('sample-shopper')).not.toBe(inviteCode('second-shopper'));
  });
});
