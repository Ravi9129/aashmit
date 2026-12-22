import { render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { AddressCard } from './address-card';

describe('AddressCard', () => {
  it('shows where to deliver', async () => {
    const { element } = await render(AddressCard, { address: sampleOrder().address });
    expect(element.textContent).toContain('Pune, Maharashtra 411001');
  });
});
