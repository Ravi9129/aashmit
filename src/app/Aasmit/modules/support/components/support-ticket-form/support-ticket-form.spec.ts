import { clickText, fill, render } from '@shared/testing/render';
import { SupportTicketDetails } from '../../models/support-ticket.model';
import { SupportTicketForm } from './support-ticket-form';

describe('SupportTicketForm', () => {
  it('needs a subject and a text', async () => {
    const { fixture, element } = await render(SupportTicketForm);
    const sent: SupportTicketDetails[] = [];
    fixture.componentInstance.sent.subscribe((details) => sent.push(details));
    clickText(element, 'Send');
    fill(element, 'input', 'Late order');
    fill(element, 'textarea', 'Where is it?');
    clickText(element, 'Send');
    expect(sent).toEqual([{ subject: 'Late order', orderNumber: '', text: 'Where is it?' }]);
  });
});
