import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { OrderAnswer, TeamOrderAnswer } from '../../models/order-answer.model';
import { sampleTeamOrder } from '../../testing/sample-team-order';
import { toTeamOrder } from '../../utils/to-order';
import { OrderActions } from './order-actions';

describe('OrderActions', () => {
  const open = (order: Partial<OrderAnswer>, changes: Partial<TeamOrderAnswer>) =>
    render(OrderActions, {
      order: toTeamOrder(sampleTeamOrder(order, changes)),
      scope: 'delivery',
      mayCancel: true,
    });

  it('confirms an order', async () => {
    fakeApi().on(
      'POST /logistic/shipments/10000001/next-step',
      sampleTeamOrder({ status: 'confirmed' }, { nextStatus: 'packed' }),
    );
    const { fixture, element } = await open({}, {});
    const statuses: string[] = [];
    fixture.componentInstance.changed.subscribe(({ order }) => statuses.push(order.status));
    clickText(element, 'Confirm order');
    await fixture.whenStable();
    expect(statuses).toEqual(['confirmed']);
  });

  it('needs a courier and a tracking number before shipping', async () => {
    const path = 'POST /logistic/shipments/10000001/next-step';
    fakeApi()
      .on('GET /logistic/couriers', [
        { courierId: 4, name: 'Fast', phone: '', isActive: true },
        { courierId: 5, name: 'Stopped', phone: '', isActive: false },
      ])
      .on(path, sampleTeamOrder({ status: 'shipped' }));
    const { fixture, element } = await open({ status: 'packed' }, { nextStatus: 'shipped' });
    expect(element.textContent).not.toContain('Stopped');
    clickText(element, 'Hand to courier');
    expect(fakeApi().bodies(path)).toEqual([]);
    fill(element, 'select', '4');
    fill(element, 'input', ' T1 ');
    clickText(element, 'Hand to courier');
    await fixture.whenStable();
    expect(fakeApi().bodies(path)).toEqual([
      { status: 'shipped', courierId: 4, trackingNumber: 'T1' },
    ]);
  });

  it('asks the delivery code and shows when it is wrong', async () => {
    const path = 'POST /logistic/shipments/10000001/next-step';
    fakeApi().on(path, refuse(400, 'The delivery code is wrong.'));
    const { fixture, element } = await open(
      { status: 'out-for-delivery' },
      { nextStatus: 'delivered' },
    );
    clickText(element, 'Mark as delivered');
    expect(fakeApi().bodies(path)).toEqual([]);
    fill(element, 'input', '1234');
    clickText(element, 'Mark as delivered');
    await fixture.whenStable();
    expect(fakeApi().bodies(path)).toEqual([
      { status: 'delivered', deliveryCode: '1234', collectedAs: 'cash' },
    ]);
    expect(element.textContent).toContain('The delivery code is wrong.');
  });

  it('hides cancel when the API does not allow it', async () => {
    const { element } = await open({ canCancel: false }, {});
    // The closed window with the reason has a button of the same name.
    const buttons = [...element.querySelectorAll('button')].filter(
      (item) => !item.closest('dialog'),
    );
    expect(buttons.map((item) => item.textContent)).not.toContain('Cancel order');
  });
});
