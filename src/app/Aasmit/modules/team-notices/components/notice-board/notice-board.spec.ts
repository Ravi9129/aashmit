import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { TeamNoticeService } from '../../services/team-notice.service';
import { NoticeBoard } from './notice-board';

describe('NoticeBoard', () => {
  it('closes a notice for this account', async () => {
    localStorage.clear();
    TestBed.inject(TeamNoticeService).create({ audience: 'everyone', text: 'Holiday on Friday' });
    const { fixture, element } = await render(NoticeBoard, {
      session: { role: 'vendor', name: 'V', accountId: 'v' },
    });
    expect(element.textContent).toContain('Holiday on Friday');
    clickText(element, 'Close');
    await fixture.whenStable();
    expect(element.textContent).not.toContain('Holiday on Friday');
  });
});
