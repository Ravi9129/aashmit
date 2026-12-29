import { TestBed } from '@angular/core/testing';
import { TeamNoticeService } from './team-notice.service';

describe('TeamNoticeService', () => {
  it('shows a notice to the right team until it is closed', () => {
    localStorage.clear();
    const service = TestBed.inject(TeamNoticeService);
    const seller = { role: 'seller' as const, name: 'S', accountId: 'a' };
    const other = { ...seller, accountId: 'b' };
    const vendor = { ...seller, role: 'vendor' as const };
    service.create({ audience: 'seller', text: 'Diwali sale' });
    expect(service.openNotices(vendor)).toEqual([]);
    const [{ id }] = service.openNotices(seller);
    service.close(id, seller);
    expect(service.openNotices(seller)).toEqual([]);
    expect(service.openNotices(other).length).toBe(1);
    service.setActive(id, false);
    expect(service.openNotices(other)).toEqual([]);
  });
});
