import { TestBed } from '@angular/core/testing';
import { GiftCardService } from './gift-card.service';

describe('GiftCardService', () => {
  it('can be used once, and not while it is stopped', () => {
    localStorage.clear();
    const service = TestBed.inject(GiftCardService);
    const card = service.create('a', { amount: 500, recipientName: 'Asha', message: '' }, 'T1');
    expect(service.redeem('WRONG', 'b')).toContain('not right');
    service.setBlocked(card.id, true);
    expect(service.redeem(card.id, 'b')).toContain('stopped');
    service.setBlocked(card.id, false);
    expect(service.redeem(card.id.toLowerCase(), 'b')).toBeNull();
    expect(service.redeem(card.id, 'c')).toContain('already used');
    expect(service.redeemedBy('b')).toHaveLength(1);
  });
});
