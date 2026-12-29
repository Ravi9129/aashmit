import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { BULK_TEMPLATE } from '../../data/bulk-template.data';
import { BulkUploadPage } from './bulk-upload-page';

describe('BulkUploadPage', () => {
  it('adds the products of a file', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[2]);
    const { fixture, element } = await render(BulkUploadPage);
    const field = element.querySelector('input')!;
    Object.defineProperty(field, 'files', { value: [{ text: async () => BULK_TEMPLATE }] });
    field.dispatchEvent(new Event('change'));
    await vi.waitFor(async () => {
      await fixture.whenStable();
      expect(element.textContent).toContain('Ready');
    });
    const count = TestBed.inject(ListedProductService).products().length;
    clickText(element, 'Add 1 product');
    await fixture.whenStable();
    expect(TestBed.inject(ListedProductService).products().length).toBe(count + 1);
    expect(element.textContent).toContain('1 product added');
  });
});
