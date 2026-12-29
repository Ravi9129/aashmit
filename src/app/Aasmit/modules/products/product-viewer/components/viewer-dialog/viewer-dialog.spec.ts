import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { ViewerDialog } from './viewer-dialog';

describe('ViewerDialog', () => {
  it('opens at once and tells when it is closed', async () => {
    stubDialog();
    const { fixture, element } = await render(ViewerDialog, { heading: 'Hoodie' });
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    expect(element.querySelector('dialog')?.open).toBe(true);
    element.querySelector('dialog')?.dispatchEvent(new Event('close'));
    expect(closed).toBe(true);
  });
});
