import { TestBed } from '@angular/core/testing';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { CustomerService } from './customer.service';

describe('CustomerService', () => {
  it('keeps the addresses of each shopper apart', () => {
    localStorage.clear();
    const service = TestBed.inject(CustomerService);
    const { address } = sampleOrder();
    const saved = service.saveAddress('a', address);
    service.saveAddress('b', address);
    service.saveAddress('a', { ...address, city: 'Nashik' }, saved.id);
    expect(service.addresses('a').map(({ city }) => city)).toEqual(['Nashik']);
    service.removeAddress(saved.id);
    expect(service.addresses('a')).toEqual([]);
    expect(service.addresses('b').length).toBe(1);
  });
});
