import { render } from '@shared/testing/render';
import { StatusBadge } from './status-badge';

describe('StatusBadge', () => {
  it('shows the status as text', async () => {
    const { element } = await render(StatusBadge, { label: 'Approved', tone: 'good' });
    expect(element.querySelector('.good')?.textContent).toBe('Approved');
  });
});
