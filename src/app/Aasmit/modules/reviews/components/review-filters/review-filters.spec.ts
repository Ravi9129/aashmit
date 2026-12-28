import { render } from '@shared/testing/render';
import { ReviewFilter } from '../../models/review-filter.model';
import { ReviewFilters } from './review-filters';

describe('ReviewFilters', () => {
  it('changes one choice and keeps the other', async () => {
    const { fixture, element } = await render(ReviewFilters, {
      filter: { withPhotos: true, verifiedOnly: false },
    });
    const sent: ReviewFilter[] = [];
    fixture.componentInstance.changed.subscribe((filter) => sent.push(filter));
    element.querySelectorAll('input')[1].click();
    expect(sent).toEqual([{ withPhotos: true, verifiedOnly: true }]);
  });
});
