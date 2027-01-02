import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { HelpAnswerService } from './help-answer.service';

describe('HelpAnswerService', () => {
  it('understands English and Hinglish questions', () => {
    const service = TestBed.inject(HelpAnswerService);
    expect(service.topicOf('mera order kahan hai')).toBe('track');
    expect(service.topicOf('paisa wapas kab milega')).toBe('refund');
    expect(service.topicOf('I want to exchange it')).toBe('return');
    expect(service.topicOf('xyz')).toBeUndefined();
    expect(service.answer(undefined).links[0].path).toBe('/support');
  });

  it('answers from the orders of the shopper', () => {
    localStorage.clear();
    const service = TestBed.inject(HelpAnswerService);
    expect(service.answer('track').links[0].path).toBe('/track-order');
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    expect(service.answer('track').text).toContain('no order');
    TestBed.inject(OrderService).place(sampleOrder());
    expect(service.answer('track').links[0].path).toBe('/orders/AAS-TEST');
    expect(service.topicOf('bill kahan milega')).toBe('receipt');
    expect(service.answer('receipt').links[0].path).toBe('/orders/AAS-TEST/receipt');
    expect(service.answer('return').links[0].path).toBe('/orders');
  });
});
