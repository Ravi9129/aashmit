import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { clickText, fill } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { ProductFormPage } from './product-form-page';

describe('ProductFormPage', () => {
  it('does not open the product of another seller', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.componentRef.setInput('productId', 'blue-stone-ring');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Product not found');
  });

  it('saves changes to an own product and sends it for review', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.componentRef.setInput('productId', 'meera-emerald-drops');
    await fixture.whenStable();
    fill(fixture.nativeElement, 'app-form-field input', 'Emerald Drops Two');
    clickText(fixture.nativeElement, 'Save product');
    expect(TestBed.inject(ListedProductService).productById('meera-emerald-drops')).toMatchObject({
      name: 'Emerald Drops Two',
      brandId: 'meera',
      status: 'in-review',
    });
  });

  it('still saves a product when its category is off', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    TestBed.inject(CategoryService).setCategoryActive('earrings', false);
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.componentRef.setInput('productId', 'meera-emerald-drops');
    await fixture.whenStable();
    fill(fixture.nativeElement, 'app-form-field input', 'Emerald Drops Two');
    clickText(fixture.nativeElement, 'Save product');
    const product = TestBed.inject(ListedProductService).productById('meera-emerald-drops');
    expect(product).toMatchObject({ name: 'Emerald Drops Two', categorySlug: 'earrings' });
  });
});
