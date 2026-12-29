import { clickText, fill, render } from '@shared/testing/render';
import { DepartmentDraft } from '../../models/category-record.model';
import { DepartmentEditor } from './department-editor';

describe('DepartmentEditor', () => {
  it('sends a new department, or the old one with its slug', async () => {
    const { fixture, element } = await render(DepartmentEditor);
    const sent: DepartmentDraft[] = [];
    fixture.componentInstance.saved.subscribe((draft) => sent.push(draft));
    clickText(element, 'Save department');
    expect(sent).toEqual([]);
    fill(element, 'input', 'Home');
    clickText(element, 'Save department');
    expect(sent[0]).toEqual({ label: 'Home', description: '' });
    fixture.componentRef.setInput('department', { slug: 'toys', label: 'Toys', description: 'T' });
    await fixture.whenStable();
    clickText(element, 'Save department');
    expect(sent[1]).toEqual({ slug: 'toys', label: 'Toys', description: 'T' });
  });
});
