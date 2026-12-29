import { cleanGiftCardCode, createGiftCardCode, readableGiftCardCode } from './gift-card-code';

describe('gift card code', () => {
  it('is long, readable and easy to type', () => {
    const code = createGiftCardCode();
    expect(code).toMatch(/^[A-Z2-9]{16}$/);
    const shown = readableGiftCardCode(code);
    expect(shown).toHaveLength(19);
    expect(cleanGiftCardCode(` ${shown.toLowerCase()} `)).toBe(code);
  });
});
