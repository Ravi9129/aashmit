import { suggestSize } from './suggest-size';

describe('suggestSize', () => {
  it('picks the smallest size that fits', () => {
    expect(suggestSize('hoodies', 94)).toBe('S');
    expect(suggestSize('hoodies', 96)).toBe('M');
    expect(suggestSize('chinos', 80)).toBe('32');
  });

  it('gives no size outside the guide', () => {
    expect(suggestSize('hoodies', 130)).toBeNull();
    expect(suggestSize('hoodies', 60)).toBeNull();
  });
});
