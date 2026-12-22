import { TestBed } from '@angular/core/testing';
import { BrandService } from '@modules/brands/services/brand.service';
import { clickText, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { MasterBrandsPage } from './master-brands-page';

describe('MasterBrandsPage', () => {
  it('approves a brand, which adds it to the store', async () => {
    localStorage.clear();
    stubDialog();
    const { fixture, element } = await render(MasterBrandsPage);
    clickText(element, 'Approve');
    await fixture.whenStable();
    expect(TestBed.inject(BrandService).brandById('kundan-house-sample')?.isActive).toBe(true);
    expect(element.querySelectorAll('app-toggle-field').length).toBe(2);
  });
});
