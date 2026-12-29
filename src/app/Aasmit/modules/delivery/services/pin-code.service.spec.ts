import { TestBed } from '@angular/core/testing';
import { PinCodeService } from './pin-code.service';

describe('PinCodeService', () => {
  it('remembers only a PIN code we deliver to', () => {
    localStorage.clear();
    const service = TestBed.inject(PinCodeService);
    expect(service.set('12').problem).toContain('6 digits');
    expect(service.pinCode()).toBe('');
    service.set(' 411001 ');
    expect(service.pinCode()).toBe('411001');
    expect(service.arrivesOn()).toBeInstanceOf(Date);
    service.restore();
    expect(service.pinCode()).toBe('411001');
  });
});
