import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { SupportTicketService } from '../../services/support-ticket.service';
import { SupportTicketCard } from './support-ticket-card';

describe('SupportTicketCard', () => {
  it('sends the reply of the team', async () => {
    localStorage.clear();
    const service = TestBed.inject(SupportTicketService);
    service.create(
      { role: 'customer', name: 'Asha', accountId: 'c1' },
      { subject: 'Late order', orderId: 'AAS-1', text: 'Where is it?' },
    );
    const { element } = await render(SupportTicketCard, {
      ticket: service.tickets()[0],
      viewer: 'team',
    });
    expect(element.textContent).toContain('Asha, customer');
    fill(element, 'textarea', 'It arrives today.');
    clickText(element, 'Send reply');
    expect(service.tickets()[0].messages[1]).toMatchObject({
      from: 'team',
      text: 'It arrives today.',
    });
  });
});
