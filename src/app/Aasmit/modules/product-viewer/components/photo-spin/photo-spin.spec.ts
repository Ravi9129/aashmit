import { render } from '@shared/testing/render';
import { PhotoSpin } from './photo-spin';

describe('PhotoSpin', () => {
  it('shows the photo that belongs to the angle', async () => {
    const imageUrls = ['/front.jpg', '/right.jpg', '/back.jpg', '/left.jpg'];
    const { fixture, element } = await render(PhotoSpin, { imageUrls, angle: 0 });
    const shown = () => element.querySelector('.shown')?.getAttribute('src');
    expect(shown()).toBe('/front.jpg');
    fixture.componentRef.setInput('angle', 185);
    await fixture.whenStable();
    expect(shown()).toBe('/back.jpg');
    fixture.componentRef.setInput('angle', 355);
    await fixture.whenStable();
    expect(shown()).toBe('/front.jpg');
  });
});
