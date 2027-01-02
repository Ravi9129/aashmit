import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { MasterDashboardPage } from './master-dashboard-page';

describe('MasterDashboardPage', () => {
  it('counts only what this person may open', async () => {
    signInAs({ role: 'master', isOwner: false, sections: ['refunds'] });
    fakeApi().on('GET /master/refunds', { items: [], total: 4 });
    const { element } = await render(MasterDashboardPage);
    const tiles = element.querySelectorAll('app-stat-tile');
    expect(tiles.length).toBe(1);
    expect(tiles[0].textContent).toContain('4');
    const masterCalls = fakeApi().requests.filter(({ call }) => call.includes('/master/'));
    expect(masterCalls.map(({ call }) => call)).toEqual(['GET /master/refunds']);
  });
});
