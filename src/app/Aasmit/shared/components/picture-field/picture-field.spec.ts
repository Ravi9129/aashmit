import { clickText, render } from '../../testing/render';
import { PictureField } from './picture-field';

describe('PictureField', () => {
  it('removes the picture and refuses a file that is none', async () => {
    const { fixture, element } = await render(PictureField, { label: 'Logo', url: 'data:,a' });
    const sent: string[] = [];
    fixture.componentInstance.changed.subscribe((url) => sent.push(url));
    clickText(element, 'Remove');
    expect(sent).toEqual(['']);
    const field = element.querySelector('input')!;
    vi.stubGlobal('createImageBitmap', () => Promise.reject(new Error('no picture')));
    Object.defineProperty(field, 'files', { value: [new File(['x'], 'x.txt')] });
    field.dispatchEvent(new Event('change'));
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose a JPG');
    expect(sent.length).toBe(1);
    vi.unstubAllGlobals();
  });
});
