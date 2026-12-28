import { code39 } from './code39';

describe('code39', () => {
  it('has start, letter and stop, each 15 wide with a gap of 1', () => {
    const { width, bars } = code39('a');
    expect(width).toBe(47);
    expect(bars).toHaveLength(15);
    expect(bars.slice(5, 10)).toEqual([
      { x: 16, width: 3 },
      { x: 20, width: 1 },
      { x: 22, width: 1 },
      { x: 26, width: 1 },
      { x: 28, width: 3 },
    ]);
  });

  it('gives every letter three wide parts and its own pattern', () => {
    const letters = [...'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-'];
    const patterns = letters.map((letter) => JSON.stringify(code39(letter)));
    expect(new Set(patterns).size).toBe(letters.length);
    letters.forEach((letter) => expect(code39(letter).width).toBe(47));
  });
});
