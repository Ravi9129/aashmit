import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { SupportTicketService } from '../../services/support-ticket.service';
import { SupportDesk } from './support-desk';

describe('SupportDesk', () => {
  it('shows only your own questions', async () => {
    localStorage.clear();
    TestBed.inject(SupportTicketService).create(
      { role: 'customer', name: 'Other', accountId: 'other' },
      { subject: 'Private', orderId: '', text: 'x' },
    );
    TestBed.inject(SessionService).signIn({ role: 'seller', name: 'S', accountId: 's1' });
    const { fixture, element } = await render(SupportDesk, { role: 'seller' });
    expect(element.textContent).not.toContain('Private');
    fill(element, 'input', 'Payout');
    fill(element, 'textarea', 'When?');
    clickText(element, 'Send');
    await fixture.whenStable();
    expect(element.querySelector('summary')?.textContent).toContain('Payout');
  });
});
