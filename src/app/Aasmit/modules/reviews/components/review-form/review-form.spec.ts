import { clickText, fill, render } from '@shared/testing/render';
import { ReviewForm } from './review-form';

describe('ReviewForm', () => {
  it('asks about the fit only for products with sizes', async () => {
    const { fixture, element } = await render(ReviewForm);
    expect(element.querySelector('[name="fit"]')).toBeNull();
    fixture.componentRef.setInput('hasSizes', true);
    await fixture.whenStable();
    const saved: { fit?: string }[] = [];
    fixture.componentInstance.saved.subscribe((review) => saved.push(review));
    element.querySelector<HTMLInputElement>('input[type=radio]')!.click();
    element.querySelectorAll<HTMLInputElement>('[name="fit"]')[1].click();
    fill(element, 'app-form-field input', 'Good');
    fill(element, 'textarea', 'Nice.');
    clickText(element, 'Save review');
    expect(saved[0].fit).toBe('true');
  });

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
