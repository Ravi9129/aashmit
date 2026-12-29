import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { CouponService } from './coupon.service';

describe('CouponService', () => {
  const item = (id: string, quantity = 1) => {
    const product = SAMPLE_PRODUCTS.find((sample) => sample.id === id)!;
    return { product, variant: product.variants[0], quantity };
  };
  let service: CouponService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(CouponService);
  });

  it('takes a percentage off, up to the limit', () => {
    expect(service.check(' aasmit10 ', [item('zip-travel-hoodie')])).toMatchObject({
      discount: 150,
    });
    expect(service.check('AASMIT10', [item('quilted-city-jacket', 4)])).toMatchObject({
      discount: 500,
    });
  });

  it('counts only the department of the coupon', () => {
    expect(service.check('SHINE150', [item('zip-travel-hoodie')]).problem).toContain('jewellery');
    expect(
      service.check('SHINE150', [item('zip-travel-hoodie'), item('blue-stone-ring')]).problem,
    ).toContain('₹1,299');
    expect(service.check('SHINE150', [item('temple-pendant-necklace')])).toMatchObject({
      discount: 150,
    });
  });

  it('refuses unknown, switched off and expired codes', () => {
    const bag = [item('quilted-city-jacket')];
    expect(service.check('NOPE', bag).problem).toBeTruthy();
    service.setActive('AASMIT10', false);
    expect(service.check('AASMIT10', bag).problem).toBeTruthy();
    service.save({ ...service.coupons()[0], isActive: true, expiresOn: '2026-12-31' });
    expect(
      service.check('AASMIT10', bag, [], new Date('2026-12-31T10:00:00Z')).problem,
    ).toBeFalsy();
    expect(service.check('AASMIT10', bag, [], new Date('2027-01-01T10:00:00Z')).problem).toContain(
      'expired',
    );
  });
});
