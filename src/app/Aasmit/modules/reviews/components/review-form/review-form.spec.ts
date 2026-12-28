import { clickText, fill, render } from '@shared/testing/render';
import { ReviewForm } from './review-form';

describe('ReviewForm', () => {
  it('needs a rating and text', async () => {
    const { fixture, element } = await render(ReviewForm);
    const saved: unknown[] = [];
    fixture.componentInstance.saved.subscribe((review) => saved.push(review));
    fill(element, 'app-form-field input', 'Good');
    fill(element, 'textarea', 'Fits well.');
    clickText(element, 'Save review');
    await fixture.whenStable();
    expect(element.textContent).toContain('Choose a rating.');
    element.querySelectorAll<HTMLInputElement>('input[type=radio]')[3].click();
    clickText(element, 'Save review');
    expect(saved).toEqual([{ rating: 4, title: 'Good', text: 'Fits well.', photoUrls: [] }]);
  });
});
