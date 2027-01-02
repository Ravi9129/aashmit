import { createHmac, timingSafeEqual } from 'node:crypto';

const API_URL = 'https://api.razorpay.com/v1';
const TIMEOUT_MS = 15_000;

export interface RazorpayKeys {
  keyId: string;
  keySecret: string;
}

/** `none`: no keys are set. `refused`: live keys without RAZORPAY_ALLOW_LIVE=yes. */
export type KeyState = RazorpayKeys | 'none' | 'refused';

/**
 * Keys come from the environment or the .env file, never from the code. Live keys need an extra
 * yes, because the amount of an order still comes from the browser until the backend counts it.
 */
export function readKeys(env: Record<string, string | undefined>): KeyState {
  const keyId = env['RAZORPAY_KEY_ID']?.trim();
  const keySecret = env['RAZORPAY_KEY_SECRET']?.trim();
  if (!keyId && !keySecret) return 'none';
  if (!keyId || !keySecret) return 'refused';
  const isAllowed = isTestKey(keyId) || env['RAZORPAY_ALLOW_LIVE'] === 'yes';
  return isAllowed ? { keyId, keySecret } : 'refused';
}

export function isTestKey(keyId: string): boolean {
  return keyId.startsWith('rzp_test_');
}

/** Only Razorpay and we know the secret, so a right signature proves who sent the answer. */
export function isSignatureValid(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string,
): boolean {
  const expected = createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest();
  const given = Buffer.from(signature, 'hex');
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Sends a request to Razorpay. Throws when it is refused. */
export async function askRazorpay<T>(
  { keyId, keySecret }: RazorpayKeys,
  path: string,
  body?: object,
): Promise<T> {
  const response = await fetch(API_URL + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const answer = (await response.json()) as T & { error?: { description?: string } };
  if (!response.ok) {
    throw new Error(`Razorpay ${response.status}: ${answer.error?.description ?? 'no reason'}`);
  }
  return answer;
}
