import { fill, render } from '../../testing/render';
import { stubDialog } from '../../testing/stub-dialog';
import { ReasonDialog } from './reason-dialog';

describe('ReasonDialog', () => {
  it('needs a reason', async () => {
    stubDialog();
    const { fixture, element } = await render(ReasonDialog, {
      heading: 'Reject',
      actionLabel: 'Reject product',
      open: true,
    });
    const reasons: string[] = [];
    fixture.componentInstance.confirmed.subscribe((reason) => reasons.push(reason));
    const submit = () => element.querySelector('form')!.dispatchEvent(new Event('submit'));
    submit();
    fill(element, 'textarea', ' Blurred photo ');
    submit();
    expect(reasons).toEqual(['Blurred photo']);
  });
});
