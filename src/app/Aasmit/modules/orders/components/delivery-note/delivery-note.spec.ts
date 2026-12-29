import { fill, render } from '@shared/testing/render';
import { DeliveryNote } from './delivery-note';

describe('DeliveryNote', () => {
  it('sends what is typed', async () => {
    const { fixture, element } = await render(DeliveryNote, { note: '' });
    const notes: string[] = [];
    fixture.componentInstance.changed.subscribe((note) => notes.push(note));
    fill(element, 'input', 'Ring twice');
    expect(notes).toEqual(['Ring twice']);
  });
});
