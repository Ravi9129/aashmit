import { render } from '@shared/testing/render';
import { BRAND_REQUESTS } from '../../data/brands.data';
import { BrandRequestRow } from './brand-request-row';

describe('BrandRequestRow', () => {
  it('shows who asks and why', async () => {
    const { element } = await render(BrandRequestRow, {
      request: BRAND_REQUESTS[2],
      sellerName: 'Meera Crafts',
    });
    expect(element.textContent).toContain('Meera Crafts');
    expect(element.textContent).toContain('I am an authorised seller');
    expect(element.textContent).toContain('In review');
  });
});
