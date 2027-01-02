import { TestBed } from '@angular/core/testing';
import { fill, render } from '@shared/testing/render';
import { MembershipService } from '../../services/membership.service';
import { MembershipLevelsPage } from './membership-levels-page';

describe('MembershipLevelsPage', () => {
  it('saves a right number and keeps the old one after a wrong number', async () => {
    localStorage.clear();
    const { element } = await render(MembershipLevelsPage);
    const silver = () =>
      TestBed.inject(MembershipService)
        .levels()
        .find(({ id }) => id === 'silver')?.from;
    const field = '[aria-label="Silver: spent in 12 months"]';
    fill(element, field, '4000');
    expect(silver()).toBe(4000);
    fill(element, field, '-5');
    expect(silver()).toBe(4000);
    expect(element.querySelector<HTMLInputElement>(field)!.value).toBe('4000');
  });
});
