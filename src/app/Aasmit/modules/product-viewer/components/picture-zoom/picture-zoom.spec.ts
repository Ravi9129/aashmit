import { render } from '@shared/testing/render';
import { PictureZoom } from './picture-zoom';

describe('PictureZoom', () => {
  it('enlarges while the mouse is on the picture', async () => {
    const { fixture, element } = await render(PictureZoom);
    const frame = element.querySelector('.frame')!;
    const move = (type: string) =>
      frame.dispatchEvent(
        Object.assign(new MouseEvent(type, { clientX: 5 }), { pointerType: 'mouse' }),
      );
    move('pointermove');
    await fixture.whenStable();
    expect(frame.classList).toContain('zoomed');
    move('pointerleave');
    await fixture.whenStable();
    expect(frame.classList).not.toContain('zoomed');
  });
});
