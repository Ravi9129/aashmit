import { render } from '@shared/testing/render';
import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('says what is missing', async () => {
    const { element } = await render(EmptyState, { heading: 'No orders yet', text: 'Shop first.' });
    expect(element.textContent).toContain('No orders yet');
    expect(element.textContent).toContain('Shop first.');
  });
});
