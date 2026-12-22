import { clickText, render } from '@shared/testing/render';
import { SAMPLE_VENDORS } from '../../data/vendors.data';
import { VendorForm } from './vendor-form';

describe('VendorForm', () => {
  it('needs the main details', async () => {
    const { fixture, element } = await render(VendorForm);
    const saved: unknown[] = [];
    fixture.componentInstance.saved.subscribe((vendor) => saved.push(vendor));
    clickText(element, 'Save vendor');
    expect(saved).toEqual([]);
    fixture.componentRef.setInput('vendor', SAMPLE_VENDORS[0]);
    await fixture.whenStable();
    clickText(element, 'Save vendor');
    expect(saved.length).toBe(1);
  });
});
