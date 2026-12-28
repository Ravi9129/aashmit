import { clickText, render } from '@shared/testing/render';
import { ReviewPhotosField } from './review-photos-field';

describe('ReviewPhotosField', () => {
  it('removes a photo, and hides the field when it is full', async () => {
    const { fixture, element } = await render(ReviewPhotosField, {
      photoUrls: ['data:,a', 'data:,b', 'data:,c'],
    });
    const sent: string[][] = [];
    fixture.componentInstance.changed.subscribe((urls) => sent.push(urls));
    expect(element.querySelector('input')).toBeNull();
    clickText(element, 'Remove');
    expect(sent).toEqual([['data:,b', 'data:,c']]);
  });
});
