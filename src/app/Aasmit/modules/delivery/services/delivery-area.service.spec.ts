import { TestBed } from '@angular/core/testing';
import { DeliveryAreaService } from './delivery-area.service';

describe('DeliveryAreaService', () => {
  const from = new Date('2026-12-28T10:00:00');

  it('uses the most exact area and can switch one off', () => {
    localStorage.clear();
    const service = TestBed.inject(DeliveryAreaService);
    const day = (pinCode: string) => service.check(pinCode, from).arrivesOn?.getDate();
    expect(day('411001')).toBe(30);
    expect(day('781001')).toBe(4);
    service.save('Assam', '781', 9);
    expect(day('781001')).toBe(7);
    service.setActive('pune', false);
    expect(service.check('411001').problem).toContain('do not deliver');
    expect(service.check('011001').problem).toContain('6 digits');
  });
});
