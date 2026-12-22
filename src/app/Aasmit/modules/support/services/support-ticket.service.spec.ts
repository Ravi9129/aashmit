import { TestBed } from '@angular/core/testing';
import { SupportTicketService } from './support-ticket.service';

describe('SupportTicketService', () => {
  it('keeps the talk between the owner and the team', () => {
    localStorage.clear();
    const service = TestBed.inject(SupportTicketService);
    const owner = { role: 'seller', name: 'S', accountId: 's1' } as const;
    service.create(owner, { subject: 'Payout', orderId: '', text: 'When?' });
    expect(service.ticketsOf({ ...owner, role: 'vendor' })).toEqual([]);
    const { id } = service.ticketsOf(owner)[0];
    service.reply(id, 'team', 'Tomorrow');
    expect(service.tickets()[0].status).toBe('answered');
    service.close(id);
    service.reply(id, 'owner', 'It did not come');
    expect(service.tickets()[0]).toMatchObject({ status: 'open' });
    expect(service.tickets()[0].messages.length).toBe(3);
  });
});
