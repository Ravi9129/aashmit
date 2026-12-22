import { clickText, fill, render } from '@shared/testing/render';
import { ReplyForm } from './reply-form';

describe('ReplyForm', () => {
  it('does not send an empty text', async () => {
    const { fixture, element } = await render(ReplyForm, { label: 'Answer', text: '' });
    const texts: string[] = [];
    fixture.componentInstance.saved.subscribe((text) => texts.push(text));
    clickText(element, 'Save');
    fill(element, 'textarea', ' Yes ');
    clickText(element, 'Save');
    expect(texts).toEqual(['Yes']);
  });
});
