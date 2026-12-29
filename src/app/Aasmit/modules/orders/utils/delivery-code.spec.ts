import { createDeliveryCode } from './delivery-code';

describe('createDeliveryCode', () => {
  it('always has four digits', () => {
    for (let index = 0; index < 50; index++) expect(createDeliveryCode()).toMatch(/^\d{4}$/);
  });
});
