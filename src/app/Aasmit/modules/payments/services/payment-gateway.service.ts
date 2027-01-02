import { Injectable, signal } from '@angular/core';
import { ConfirmedPayment, PaymentConfig, RazorpayAnswer } from '../models/payment.model';

/** Talks to our own server (src/server/payments). The secret key never reaches the browser. */
@Injectable({ providedIn: 'root' })
export class PaymentGatewayService {
  private readonly loaded = signal<PaymentConfig | null>(null);
  /** `null` until the server answered. */
  readonly config = this.loaded.asReadonly();

  async loadConfig(): Promise<PaymentConfig> {
    const config = this.loaded() ?? (await this.send<PaymentConfig>('config'));
    this.loaded.set(config);
    return config;
  }

  /** Starts a payment and returns its Razorpay order number. */
  async createOrder(amount: number): Promise<string> {
    const { orderId } = await this.send<{ orderId: string }>('orders', {
      amount: Math.round(amount * 100),
    });
    return orderId;
  }

  /** The server checks the signature and asks Razorpay whether the money has arrived. */
  confirm(answer: RazorpayAnswer): Promise<ConfirmedPayment> {
    return this.send<ConfirmedPayment>('confirm', answer);
  }

  private async send<T>(path: string, body?: object): Promise<T> {
    const response = await fetch(`/api/payments/${path}`, {
      method: body ? 'POST' : 'GET',
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    if (!response.ok) throw new Error(`Payment server answered ${response.status}`);
    return (await response.json()) as T;
  }
}
