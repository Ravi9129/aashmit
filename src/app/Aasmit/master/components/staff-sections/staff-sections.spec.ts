import { clickText, render } from '@shared/testing/render';
import { StaffSections } from './staff-sections';

describe('StaffSections', () => {
  it('fills a ready choice and changes single boxes', async () => {
    const { fixture, element } = await render(StaffSections, { actionLabel: 'Save access' });
    const saved: string[][] = [];
    fixture.componentInstance.saved.subscribe((sections) => saved.push(sections));
    clickText(element, 'Orders');
    await fixture.whenStable();
    const checked = element.querySelectorAll<HTMLInputElement>('input:checked');
    expect(checked.length).toBe(3);
    checked[0].click();
    clickText(element, 'Save access');
    expect(saved[0]).toEqual(['/master/returns', '/master/support']);
  });
});
