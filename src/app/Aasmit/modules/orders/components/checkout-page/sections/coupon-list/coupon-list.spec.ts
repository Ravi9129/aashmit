import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_OFFERS } from '@modules/offers/testing/sample-offers';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, render } from '@shared/testing/render';
import { CouponList } from './coupon-list';

describe('CouponList', () => {
  it('offers only the coupons that work', async () => {
    localStorage.clear();
    const product = SAMPLE_PRODUCTS.find(({ id }) => id === 'temple-pendant-necklace')!;
    const items = [{ product, variant: product.variants[0], quantity: 1 }];
    fakeApi().on('GET /store/offers', SAMPLE_OFFERS);
    const { fixture, element } = await render(CouponList, { items });
    const sent: string[] = [];
    fixture.componentInstance.chosen.subscribe((code) => sent.push(code));
    clickText(element, 'SHINE150');
    expect(sent).toEqual(['SHINE150']);
    fixture.componentRef.setInput('items', []);
    await fixture.whenStable();
    expect(element.querySelector('li')).toBeNull();
  });
});
