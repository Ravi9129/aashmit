import { isSignatureValid, readKeys } from './razorpay-client';

describe('razorpay-client', () => {
  it('accepts test keys, and live keys only with an extra yes', () => {
    const live = { RAZORPAY_KEY_ID: 'rzp_live_1', RAZORPAY_KEY_SECRET: 's' };
    expect(readKeys({})).toBe('none');
    expect(readKeys({ RAZORPAY_KEY_ID: 'rzp_test_1' })).toBe('refused');
    expect(readKeys({ ...live, RAZORPAY_KEY_ID: 'rzp_test_1' })).toMatchObject({
      keyId: 'rzp_test_1',
    });
    expect(readKeys(live)).toBe('refused');
    expect(readKeys({ ...live, RAZORPAY_ALLOW_LIVE: 'yes' })).toMatchObject({
      keyId: 'rzp_live_1',
    });
  });

  it('knows a right signature from a wrong one', () => {
    // HMAC SHA256 of "order_1|pay_1" with the key "secret".
    const signature = '52115a0d3400de9e86aade1f1b6eba9e8974604f4e267a9e9a16633a4c8dd2cb';
    expect(isSignatureValid('order_1', 'pay_1', signature, 'secret')).toBe(true);
    expect(isSignatureValid('order_2', 'pay_1', signature, 'secret')).toBe(false);
    expect(isSignatureValid('order_1', 'pay_1', 'zz', 'secret')).toBe(false);
  });
});
