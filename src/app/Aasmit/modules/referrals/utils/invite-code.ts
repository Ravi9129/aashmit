const LENGTH = 7;

/** Always the same short code for an account, without showing the account id. */
export function inviteCode(accountId: string): string {
  let hash = 2166136261;
  for (const letter of accountId) {
    hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619) >>> 0;
  }
  return hash.toString(36).toUpperCase().padStart(LENGTH, 'A').slice(-LENGTH);
}
