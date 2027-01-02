import { FormControl, FormGroup } from '@angular/forms';
import { render } from '@shared/testing/render';
import { ProductColorFields } from './product-color-fields';

describe('ProductColorFields', () => {
  it('hides the remove button for the only colour', async () => {
    const group = new FormGroup({
      name: new FormControl('Red', { nonNullable: true }),
      colorCode: new FormControl('#ff0000', { nonNullable: true }),
      imageUrls: new FormControl<string[]>([], { nonNullable: true }),
      spinImageUrls: new FormControl<string[]>([], { nonNullable: true }),
    });
    const { element } = await render(ProductColorFields, { group, canRemove: false });
    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelector('input')?.value).toBe('Red');
  });
});
