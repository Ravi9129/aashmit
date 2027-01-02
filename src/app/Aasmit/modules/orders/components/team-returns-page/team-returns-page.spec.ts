import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { sampleTeamReturn } from '../../testing/sample-team-order';
import { TeamReturnsPage } from './team-returns-page';

describe('TeamReturnsPage', () => {
  it('approves a return', async () => {
    fakeApi()
      .on('GET /seller/returns', { items: [sampleTeamReturn()], total: 1 })
      .on('POST /seller/returns/5/next-step', {});
    const { fixture, element } = await render(TeamReturnsPage, {
      heading: 'Returns',
      scope: 'own',
    });
    clickText(element, 'Accept');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /seller/returns/5/next-step')).toEqual([{ status: 'approved' }]);
  });

  it('asks how many pieces are good before the refund', async () => {
    const answer = sampleTeamReturn({ nextStatuses: ['completed'] });
    answer.return.status = 'picked-up';
    fakeApi()
      .on('GET /master/returns', { items: [answer], total: 1 })
      .on('POST /master/returns/5/next-step', {});
    const { fixture, element } = await render(TeamReturnsPage, {
      heading: 'Returns',
      scope: 'all',
    });
    clickText(element, 'Check and refund');
    await fixture.whenStable();
    fill(element, 'input[name=line-9]', '1');
    element.querySelector('app-return-check-form form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/returns/5/next-step')).toEqual([
      { status: 'completed', lines: [{ returnLineId: 9, goodQuantity: 1 }] },
    ]);
  });
});
