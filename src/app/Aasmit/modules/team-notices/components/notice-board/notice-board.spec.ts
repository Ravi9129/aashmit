import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { NoticeBoard } from './notice-board';

describe('NoticeBoard', () => {
  it('closes a notice for this account', async () => {
    localStorage.clear();
    signInAs({ role: 'vendor' });
    let notices = [
      {
        teamNoticeId: 1,
        audience: 'vendor',
        text: 'Holiday on Friday',
        isActive: true,
        createdAt: '2026-12-20T10:00:00Z',
        closedCount: 0,
      },
    ];
    fakeApi()
      .on('GET /team/notices', () => notices)
      .on('POST /team/notices/1/close', () => void (notices = []));
    const { fixture, element } = await render(NoticeBoard, {
      session: { role: 'vendor', name: 'V', accountId: '1' },
    });
    expect(element.textContent).toContain('Holiday on Friday');
    clickText(element, 'Close');
    await fixture.whenStable();
    expect(element.textContent).not.toContain('Holiday on Friday');
  });
});
