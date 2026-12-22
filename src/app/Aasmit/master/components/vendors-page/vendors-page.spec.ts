import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { VendorsPage } from './vendors-page';

describe('VendorsPage', () => {
  it('lists vendors and purchase orders', async () => {
    localStorage.clear();
    stubDialog();
    const { element } = await render(VendorsPage);
    expect(element.textContent).toContain('PO-SAMPLE-1');
    expect(element.querySelector('li')?.textContent).toContain('Shree Textiles');
  });
});
