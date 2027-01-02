import { SIZE_GUIDES } from '@modules/products/size-guide/testing/sample-size-guides';
import { suggestSize } from './suggest-size';

describe('suggestSize', () => {
  it('picks the smallest size that fits', () => {
    expect(suggestSize(SIZE_GUIDES['tops'], 94)).toBe('S');
    expect(suggestSize(SIZE_GUIDES['tops'], 96)).toBe('M');
    expect(suggestSize(SIZE_GUIDES['trousers'], 80)).toBe('32');
  });

  it('gives no size outside the guide', () => {
    expect(suggestSize(SIZE_GUIDES['tops'], 130)).toBeNull();
    expect(suggestSize(SIZE_GUIDES['tops'], 60)).toBeNull();
  });
});
