import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { ActivityPage } from './activity-page';

describe('ActivityPage', () => {
  it('shows changes, and only those of one part of the store', async () => {
    const entry = {
      person: 'Asha',
      area: 'Coupons',
      recordId: 'DIWALI',
      change: 'isActive: false',
      isDone: false,
      createdAt: '2026-12-30T10:00:00Z',
    };
    fakeApi()
      .on('GET /master/activity/areas', ['Coupons'])
      .on('GET /master/activity', { items: [entry], total: 1 });
    const { fixture, element } = await render(ActivityPage);
    expect(element.textContent).toContain('Asha');
    expect(element.textContent).toContain('Not saved');
    fill(element, 'select', 'Coupons');
    await fixture.whenStable();
    expect(fakeApi().requests.at(-1)?.query).toContain('area=Coupons');
  });
});
