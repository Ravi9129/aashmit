import { fill, render } from '@shared/testing/render';
import { DeliveryChoice } from '../../models/delivery-choice.model';
import { DeliveryChoiceField } from './delivery-choice';

describe('DeliveryChoiceField', () => {
  it('offers a week from the earliest day', async () => {
    const { fixture, element } = await render(DeliveryChoiceField, {
      earliest: new Date(2027, 0, 5),
      choice: { laterDays: 0, time: 'any' },
    });
    const sent: DeliveryChoice[] = [];
    fixture.componentInstance.changed.subscribe((choice) => sent.push(choice));
    const options = [...element.querySelectorAll('select')[0].options];
    expect(options.length).toBe(7);
    expect(options[0].textContent).toContain('5 Jan (earliest)');
    fill(element, 'select', '2');
    fill(element, 'label:last-child select', 'evening');
    expect(sent).toEqual([
      { laterDays: 2, time: 'any' },
      { laterDays: 0, time: 'evening' },
    ]);
  });
});
