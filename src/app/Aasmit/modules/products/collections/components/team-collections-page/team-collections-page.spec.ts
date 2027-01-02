import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { CollectionService } from '../../services/collection.service';
import { TeamCollectionsPage } from './team-collections-page';

describe('TeamCollectionsPage', () => {
  it('changes a collection', async () => {
    localStorage.clear();
    const { fixture, element } = await render(TeamCollectionsPage);
    clickText(element, 'Change');
    await fixture.whenStable();
    element.querySelector<HTMLInputElement>('app-collection-editor [type="checkbox"]')!.click();
    clickText(element, 'Save collection');
    await fixture.whenStable();
    const [first] = TestBed.inject(CollectionService).collections();
    expect(first.productIds.length).toBe(2);
    expect(element.querySelectorAll('app-collection-editor').length).toBe(1);
  });
});
