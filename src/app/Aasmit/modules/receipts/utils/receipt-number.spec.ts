import { receiptNumber } from './receipt-number';

describe('receiptNumber', () => {
  it('follows the order number, also for older orders', () => {
    expect(receiptNumber('AA-J-10000007')).toBe('RC-J-10000007');
    expect(receiptNumber('TEST-NEW')).toBe('RC-TEST-NEW');
  });
});
