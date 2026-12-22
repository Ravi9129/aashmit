import { render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { OrderLines } from './order-lines';

describe('OrderLines', () => {
  it('shows the title, colour, size and amount', async () => {
    const [line] = sampleOrder().lines;
    const { element } = await render(OrderLines, { lines: [{ ...line, size: 'M' }] });
    expect(element.querySelector('a')?.textContent).toBe('Blue Stone Ring');
    expect(element.textContent).toContain('Colour: Silver and blue');
    expect(element.textContent).toContain('Size: M');
    expect(element.textContent).toContain('₹1,398');
  });
});
