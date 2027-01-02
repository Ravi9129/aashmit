import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { SubscribersPage } from './subscribers-page';

describe('SubscribersPage', () => {
  it('lists and removes people', async () => {
    let items = [{ subscriberId: 1, email: 'a@example.com', createdAt: '2026-12-20T10:00:00Z' }];
    fakeApi()
      .on('GET /master/newsletter', () => ({ items, total: items.length }))
      .on('DELETE /master/newsletter/1', () => void (items = []));
    const { fixture, element } = await render(SubscribersPage);
    expect(element.textContent).toContain('a@example.com');
    clickText(element, 'Remove');
    await fixture.whenStable();
    expect(element.textContent).toContain('Nobody has subscribed yet');
  });
});
