import { clickText, fill, render } from '@shared/testing/render';
import { CATEGORIES, DEPARTMENTS } from '../../data/categories.data';
import { CategoryDraft } from '../../models/category-record.model';
import { CategoryEditor } from './category-editor';

describe('CategoryEditor', () => {
  it('needs a name and a department', async () => {
    const { fixture, element } = await render(CategoryEditor, { departments: DEPARTMENTS });
    const sent: CategoryDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => sent.push(draft));
    fill(element, 'input', 'Scarves');
    clickText(element, 'Save category');
    expect(sent).toEqual([]);
    fill(element, 'select', 'clothing');
    clickText(element, 'Save category');
    expect(sent[0]).toMatchObject({ label: 'Scarves', department: 'clothing' });
    expect(sent[0].slug).toBeUndefined();
  });

  it('keeps the department of an existing category', async () => {
    const inputs = { departments: DEPARTMENTS, category: CATEGORIES[0] };
    const { fixture, element } = await render(CategoryEditor, inputs);
    const sent: CategoryDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => sent.push(draft));
    expect(element.querySelector('select')?.disabled).toBe(true);
    clickText(element, 'Save category');
    expect(sent[0]).toEqual({ ...CATEGORIES[0], imageUrl: undefined });
  });
});
