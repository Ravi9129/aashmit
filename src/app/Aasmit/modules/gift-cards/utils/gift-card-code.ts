/** Letters and digits that cannot be mixed up, so no O, 0, I, 1 or L. */
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const LENGTH = 16;

export function createGiftCardCode(): string {
  const values = crypto.getRandomValues(new Uint32Array(LENGTH));
  return Array.from(values, (value) => LETTERS[value % LETTERS.length]).join('');
}

/** The code as people type it, with or without spaces and dashes. */
export function cleanGiftCardCode(text: string): string {
  return text.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/** ABCD EFGH JKMN PQRS */
export function readableGiftCardCode(code: string): string {
  return code.replace(/(.{4})(?=.)/g, '$1 ');
}
