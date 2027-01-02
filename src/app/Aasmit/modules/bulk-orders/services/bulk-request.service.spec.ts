import { TestBed } from '@angular/core/testing';
import { BulkRequestService } from './bulk-request.service';

describe('BulkRequestService', () => {
  it('saves a request as new and moves it on', () => {
    localStorage.clear();
    const service = TestBed.inject(BulkRequestService);
    service.send({
      name: 'Asha',
      company: '',
      phone: '9000000000',
      email: '',
      pieces: 50,
      neededBy: '',
      text: 'T-shirts',
    });
    const [request] = service.requests();
    expect(request.status).toBe('new');
    service.setStatus(request.id, 'contacted');
    expect(service.requests()[0].status).toBe('contacted');
  });
});
