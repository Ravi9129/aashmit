import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { CommissionPage } from './commission-page';

describe('CommissionPage', () => {
  it('changes one category and puts it back on the default', async () => {
    localStorage.clear();
    signInAs({ role: 'master' });
    fakeApi()
      .on('GET /master/commission', { defaultCommissionPercent: 10 })
      .on('GET /master/commission/categories', [
        { categoryId: 3, label: 'Hoodies', departmentLabel: 'Clothing', commissionPercent: null },
      ])
      .on('PUT /master/commission/categories/3');
    const { element } = await render(CommissionPage);
    await vi.waitFor(() => expect(element.textContent).toContain('Hoodies'));
    fill(element, '.categories input', '15');
    fill(element, '.categories input', '');
    await vi.waitFor(() =>
      expect(fakeApi().bodies('PUT /master/commission/categories/3')).toEqual([
        { commissionPercent: 15 },
        { commissionPercent: null },
      ]),
    );
  });
});
