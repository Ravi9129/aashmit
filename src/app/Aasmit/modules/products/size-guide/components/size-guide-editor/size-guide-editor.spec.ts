import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { SizeGuideEditor } from './size-guide-editor';

describe('SizeGuideEditor', () => {
  it('changes a table', async () => {
    fakeApi()
      .on('GET /store/size-guides', [
        {
          sizeGuideId: 2,
          slug: 'tops',
          label: 'Tops',
          columns: ['Size', 'Chest'],
          rows: [['S', '1']],
        },
      ])
      .on('PUT /master/size-guides/2', {});
    const { fixture, element } = await render(SizeGuideEditor);
    clickText(element, 'Edit');
    await fixture.whenStable();
    fill(element, 'textarea', 'Size, Chest\nS, 102\nM, 107');
    clickText(element, 'Save size guide');
    await fixture.whenStable();
    expect(fakeApi().bodies('PUT /master/size-guides/2')).toEqual([
      {
        label: 'Tops',
        columns: ['Size', 'Chest'],
        rows: [
          ['S', '102'],
          ['M', '107'],
        ],
      },
    ]);
  });
});
