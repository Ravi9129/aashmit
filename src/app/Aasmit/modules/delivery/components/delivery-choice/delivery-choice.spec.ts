import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { DeliveryChoice } from '../../models/delivery-choice.model';
import { DeliveryChoiceField } from './delivery-choice';

describe('DeliveryChoiceField', () => {
  it('offers a week from the earliest day', async () => {
    fakeApi().on('GET /store/delivery-times', {
      maxLaterDays: 6,
      times: [{ deliveryTimeId: 2, label: 'Evening' }],
    });
    const { fixture, element } = await render(DeliveryChoiceField, {
      earliest: '2027-01-05',
      choice: { laterDays: 0, deliveryTimeId: null },
    });
    const sent: DeliveryChoice[] = [];
    fixture.componentInstance.changed.subscribe((choice) => sent.push(choice));
    const options = [...element.querySelectorAll('select')[0].options];
    expect(options.length).toBe(7);
    expect(options[0].textContent).toContain('5 Jan (earliest)');
    fill(element, 'select', '2');
    fill(element, 'label:last-child select', '2');
    expect(sent).toEqual([
      { laterDays: 2, deliveryTimeId: null },
      { laterDays: 0, deliveryTimeId: 2 },
    ]);
  });
});
