/** People type spaces, dashes and small letters. */
export function cleanGiftCardCode(text: string): string {
  return text.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/** Groups of four, which are easier to read aloud. */
export function readableGiftCardCode(code: string): string {
  return cleanGiftCardCode(code).replace(/(.{4})(?=.)/g, '$1 ');
}
