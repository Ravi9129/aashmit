import { TestBed } from '@angular/core/testing';
import { SupportTicketService } from '@modules/support/services/support-ticket.service';
import { render } from '@shared/testing/render';
import { MasterSupportPage } from './master-support-page';

describe('MasterSupportPage', () => {
  it('shows open questions first', async () => {
    localStorage.clear();
    const service = TestBed.inject(SupportTicketService);
    service.create(
      { role: 'vendor', name: 'V', accountId: 'v1' },
      { subject: 'Bill', orderId: '', text: 'x' },
    );
    const { fixture, element } = await render(MasterSupportPage);
    expect(element.textContent).toContain('V, vendor');
    service.close(service.tickets()[0].id);
    await fixture.whenStable();
    expect(element.textContent).toContain('Nothing to answer');
  });
});
