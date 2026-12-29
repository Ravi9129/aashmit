import { fill, render } from '@shared/testing/render';
import { CustomerNotes } from './customer-notes';

describe('CustomerNotes', () => {
  it('adds a note', async () => {
    const { fixture, element } = await render(CustomerNotes, {
      notes: [{ text: 'Wants a call', writtenBy: 'Asha', on: '2026-12-29T10:00:00Z' }],
    });
    const added: string[] = [];
    fixture.componentInstance.added.subscribe((text) => added.push(text));
    expect(element.textContent).toContain('Wants a call');
    fill(element, 'textarea', 'Called back');
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    expect(added).toEqual(['Called back']);
  });
});
