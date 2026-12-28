import { render } from '@shared/testing/render';
import { ParcelBarcode } from './parcel-barcode';

describe('ParcelBarcode', () => {
  it('draws the bars', async () => {
    const { element } = await render(ParcelBarcode, { text: 'A' });
    expect(element.querySelectorAll('rect').length).toBe(15);
  });
});
