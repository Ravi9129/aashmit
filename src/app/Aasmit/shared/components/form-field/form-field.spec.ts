import { FormControl, Validators } from '@angular/forms';
import { fill, render } from '../../testing/render';
import { FormField } from './form-field';

describe('FormField', () => {
  it('shows the error only after the field was used', async () => {
    const control = new FormControl('', Validators.required);
    const { fixture, element } = await render(FormField, { label: 'City', control });
    expect(element.textContent).not.toContain('is needed');
    control.markAsTouched();
    await fixture.whenStable();
    expect(element.textContent).toContain('City is needed.');
    fill(element, 'input', 'Pune');
    await fixture.whenStable();
    expect(control.value).toBe('Pune');
    expect(element.textContent).not.toContain('is needed');
  });

  it('gives numbers as numbers', async () => {
    const control = new FormControl(1, Validators.min(1));
    const { element } = await render(FormField, { label: 'Price', control, type: 'number' });
    fill(element, 'input', '25');
    expect(control.value).toBe(25);
  });
});
