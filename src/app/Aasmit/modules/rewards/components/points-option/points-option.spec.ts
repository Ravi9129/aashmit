import { render } from '@shared/testing/render';
import { PointsOption } from './points-option';

describe('PointsOption', () => {
  it('is hidden without points', async () => {
    const { fixture, element } = await render(PointsOption, { balance: 0, used: 0 });
    expect(element.querySelector('input')).toBeNull();
    fixture.componentRef.setInput('balance', 40);
    await fixture.whenStable();
    const sent: boolean[] = [];
    fixture.componentInstance.changed.subscribe((value) => sent.push(value));
    element.querySelector('input')!.click();
    expect(sent).toEqual([true]);
  });
});
