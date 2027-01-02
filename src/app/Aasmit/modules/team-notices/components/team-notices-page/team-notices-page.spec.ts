import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { TeamNoticesPage } from './team-notices-page';

describe('TeamNoticesPage', () => {
  it('shows a new notice to the chosen team', async () => {
    const notices: object[] = [];
    fakeApi()
      .on('GET /master/notices', () => notices)
      .on('POST /master/notices', ({ body }: { body: object }) => {
        notices.push({
          ...body,
          teamNoticeId: 1,
          createdAt: '2026-12-20T10:00:00Z',
          closedCount: 0,
        });
      });
    const { fixture, element } = await render(TeamNoticesPage);
    fill(element, 'select', 'vendor');
    fill(element, 'textarea', 'Send bills before Friday');
    clickText(element, 'Show notice');
    await fixture.whenStable();
    expect(element.querySelector('app-toggle-field')?.textContent).toContain('Vendors');
  });
});
