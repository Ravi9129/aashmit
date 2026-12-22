import { render } from '@shared/testing/render';
import { ReturnStatus } from './return-status';

describe('ReturnStatus', () => {
  it('uses plain words', async () => {
    const { element } = await render(ReturnStatus, { status: 'picked-up' });
    expect(element.textContent).toBe('Picked up');
  });
});
