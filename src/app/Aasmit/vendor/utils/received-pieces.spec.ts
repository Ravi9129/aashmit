import { SAMPLE_PURCHASE_ORDERS } from '../data/vendors.data';
import { receivedPieces } from './received-pieces';

describe('receivedPieces', () => {
  it('leaves out damaged and missing pieces', () => {
    const [, order] = SAMPLE_PURCHASE_ORDERS;
    expect(receivedPieces(order)).toBe(order.quantity);
    const receipt = { goodPieces: 25, damagedPieces: 3, note: '' };
    expect(receivedPieces({ ...order, receipt })).toBe(25);
  });
});
