import { TestBed } from '@angular/core/testing';
import { CustomerCareService } from './customer-care.service';

describe('CustomerCareService', () => {
  it('keeps notes, newest first, and the cash rule', () => {
    localStorage.clear();
    const service = TestBed.inject(CustomerCareService);
    service.addNote('c', ' First ', 'Asha');
    service.addNote('c', 'Second', 'Asha');
    service.addNote('c', '  ', 'Asha');
    service.setCashOnDelivery('c', false);
    const care = service.careFor('c');
    expect(care.notes.map(({ text }) => text)).toEqual(['Second', 'First']);
    expect(care.isCashOnDeliveryBlocked).toBe(true);
    expect(service.careFor('other').isCashOnDeliveryBlocked).toBe(false);
  });
});
