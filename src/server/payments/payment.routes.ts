import express, { NextFunction, Request, Response, Router } from 'express';
import {
  askRazorpay,
  isSignatureValid,
  isTestKey,
  RazorpayKeys,
  readKeys,
} from './razorpay-client';

/** ₹5,00,000 in paise. More than any bag, so it only stops mistakes. */
const MAX_AMOUNT = 50_000_000;

/** Names of Razorpay and how the store calls them. Anything else is a payment app. */
const KINDS: Record<string, string> = {
  upi: 'upi',
  card: 'card',
  emi: 'card',
  netbanking: 'net-banking',
};

interface RazorpayPayment {
  order_id: string;
  amount: number;
  currency: string;
  method: string;
  status: string;
}

/** Answers under /api/payments. */
export function paymentRoutes(): Router {
  const router = express.Router();
  router.use(express.json({ limit: '10kb' }));

  router.get('/config', (_request, response) => {
    const keys = readKeys(process.env);
    if (keys === 'refused') {
      response.sendStatus(503);
      return;
    }
    const keyId = keys === 'none' ? null : keys.keyId;
    response.json({ keyId, isTest: !keyId || isTestKey(keyId) });
  });

  router.post('/orders', async (request, response) => {
    const keys = activeKeys(response);
    if (!keys) return;
    const amount: unknown = request.body?.amount;
    if (!Number.isInteger(amount) || Number(amount) < 100 || Number(amount) > MAX_AMOUNT) {
      response.sendStatus(400);
      return;
    }
    const order = await askRazorpay<{ id: string }>(keys, '/orders', { amount, currency: 'INR' });
    response.json({ orderId: order.id });
  });

  router.post('/confirm', async (request, response) => {
    const keys = activeKeys(response);
    if (!keys) return;
    const orderId = String(request.body?.razorpay_order_id ?? '');
    const paymentId = String(request.body?.razorpay_payment_id ?? '');
    const signature = String(request.body?.razorpay_signature ?? '');
    if (!isSignatureValid(orderId, paymentId, signature, keys.keySecret)) {
      response.sendStatus(400);
      return;
    }
    const path = `/payments/${encodeURIComponent(paymentId)}`;
    let payment = await askRazorpay<RazorpayPayment>(keys, path);
    // Money that is not captured goes back to the shopper by itself after some days.
    if (payment.status === 'authorized') {
      const { amount, currency } = payment;
      payment = await askRazorpay<RazorpayPayment>(keys, `${path}/capture`, { amount, currency });
    }
    if (payment.status !== 'captured' || payment.order_id !== orderId) {
      response.sendStatus(409);
      return;
    }
    response.json({ kind: KINDS[payment.method] ?? 'payment-app', amount: payment.amount });
  });

  // The reason goes to the server log. The browser only hears that it failed.
  router.use((error: Error, _request: Request, response: Response, _next: NextFunction) => {
    console.error('Payment request failed:', error.message);
    response.sendStatus(502);
  });
  return router;
}

function activeKeys(response: Response): RazorpayKeys | null {
  const keys = readKeys(process.env);
  if (typeof keys !== 'string') return keys;
  response.sendStatus(503);
  return null;
}
