import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { StoreLimits } from '../../models/store-limits.model';
import { StoreLimitsForm } from './store-limits-form';

describe('StoreLimitsForm', () => {
  const limits: StoreLimits = {
    maximumQuantity: 1,
    lowStock: 1,
    sponsoredFirst: 1,
    pointsSharePercent: 1,
    membershipDays: 1,
    dispatchDays: 1,
    packingDays: 1,
    laterDays: 1,
    deliveryTries: 1,
    latePercent: 1,
    cancelledPercent: 1,
    returnedPercent: 1,
    lowestRating: 1,
    bigDiscountPercent: 1,
    problemOrders: 1,
    salesDays: 1,
    stockDays: 1,
    minimumStock: 1,
  };

  it('saves all limits together, but no impossible one', async () => {
    fakeApi().on('GET /master/limits', limits).on('PUT /master/limits', limits);
    const { fixture, element } = await render(StoreLimitsForm);
    fill(element, 'input', '0');
    clickText(element, 'Save limits');
    expect(fakeApi().bodies('PUT /master/limits')).toEqual([]);
    fill(element, 'input', '5');
    clickText(element, 'Save limits');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/limits')).toEqual([{ ...limits, maximumQuantity: 5 }]);
  });
});
