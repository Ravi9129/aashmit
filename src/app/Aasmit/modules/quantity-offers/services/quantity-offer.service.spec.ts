import { TestBed } from '@angular/core/testing';
import { QuantityOfferService } from './quantity-offer.service';

describe('QuantityOfferService', () => {
  it('gives the best offer that is reached and names the next one', () => {
    localStorage.clear();
    const service = TestBed.inject(QuantityOfferService);
    expect(service.discount(2, 1000)).toBe(0);
    expect(service.discount(4, 1000)).toBe(50);
    expect(service.discount(9, 1000)).toBe(100);
    expect(service.nextFor(3)?.pieces).toBe(5);
    expect(service.nextFor(5)).toBeUndefined();
    service.setActive('5', false);
    expect(service.discount(9, 1000)).toBe(50);
  });
});
