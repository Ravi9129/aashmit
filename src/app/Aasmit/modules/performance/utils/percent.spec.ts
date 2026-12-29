import { percent } from './percent';

describe('percent', () => {
  it('rounds and does not divide by zero', () => {
    expect(percent(1, 3)).toBe(33);
    expect(percent(0, 0)).toBe(0);
  });
});
