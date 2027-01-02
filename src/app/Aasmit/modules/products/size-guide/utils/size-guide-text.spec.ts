import { SIZE_GUIDES } from '../testing/sample-size-guides';
import { readSizeGuide, toSizeGuideText } from './size-guide-text';

describe('size guide text', () => {
  it('reads what it wrote', () => {
    expect(readSizeGuide(toSizeGuideText(SIZE_GUIDES.tops))).toEqual(SIZE_GUIDES.tops);
  });

  it('leaves out empty lines', () => {
    expect(readSizeGuide('Size, Chest\n\n S ,102 \n')).toEqual({
      columns: ['Size', 'Chest'],
      rows: [['S', '102']],
    });
  });
});
