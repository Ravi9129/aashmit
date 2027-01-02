import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { BulkRequestService } from '../../services/bulk-request.service';
import { TeamBulkOrdersPage } from './team-bulk-orders-page';

describe('TeamBulkOrdersPage', () => {
  it('moves a request from new to closed', async () => {
    localStorage.clear();
    const service = TestBed.inject(BulkRequestService);
    service.send({
      name: 'Asha',
      company: 'School',
      phone: '9000000000',
      email: '',
      pieces: 50,
      neededBy: '',
      text: 'T-shirts',
    });
    const { fixture, element } = await render(TeamBulkOrdersPage);
    clickText(element, 'Mark as called');
    await fixture.whenStable();
    clickText(element, 'Close');
    await fixture.whenStable();
    expect(service.requests()[0].status).toBe('closed');
    expect(element.querySelector('button')).toBeNull();
  });
});
