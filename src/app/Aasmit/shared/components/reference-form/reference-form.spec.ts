import { clickText, fill, render } from '../../testing/render';
import { ReferenceForm } from './reference-form';

describe('ReferenceForm', () => {
  it('needs a reference', async () => {
    const { fixture, element } = await render(ReferenceForm, { actionLabel: 'Save as paid' });
    const saved: string[] = [];
    fixture.componentInstance.saved.subscribe((reference) => saved.push(reference));
    fill(element, 'input', '  ');
    clickText(element, 'Save as paid');
    fill(element, 'input', ' UTR1 ');
    clickText(element, 'Save as paid');
    expect(saved).toEqual(['UTR1']);
  });
});
