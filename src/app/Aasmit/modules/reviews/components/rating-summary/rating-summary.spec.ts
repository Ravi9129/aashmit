import { render } from '@shared/testing/render';
import { RatingSummary } from './rating-summary';

describe('RatingSummary', () => {
  it('filters by stars, and clears on the second click', async () => {
    const summary = {
      average: 5,
      count: 2,
      byStars: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: stars === 5 ? 2 : 0 })),
    };
    const { fixture, element } = await render(RatingSummary, { summary, selectedStars: 0 });
    const picked: number[] = [];
    fixture.componentInstance.starsSelected.subscribe((stars) => picked.push(stars));
    const buttons = element.querySelectorAll('button');
    expect(buttons[1].disabled).toBe(true);
    buttons[0].click();
    fixture.componentRef.setInput('selectedStars', 5);
    await fixture.whenStable();
    buttons[0].click();
    expect(picked).toEqual([5, 0]);
  });
});
