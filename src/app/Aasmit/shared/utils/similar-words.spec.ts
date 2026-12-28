import { isSimilarWord } from './similar-words';

describe('isSimilarWord', () => {
  it('allows one typing mistake in longer words', () => {
    for (const typed of ['hoodie', 'hodie', 'hooodie', 'hoddie', 'hoodei']) {
      expect(isSimilarWord(typed, 'hoodie')).toBe(true);
    }
    expect(isSimilarWord('hdodei', 'hoodie')).toBe(false);
    expect(isSimilarWord('king', 'ring')).toBe(false);
  });
});
