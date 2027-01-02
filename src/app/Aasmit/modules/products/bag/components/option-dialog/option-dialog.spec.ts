import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CartService } from '../../services/cart.service';
import { OptionChoiceService } from '../../services/option-choice.service';
import { OptionDialog } from './option-dialog';

describe('OptionDialog', () => {
  it('asks for a size, then puts that colour and size in the bag', async () => {
    localStorage.clear();
    stubDialog();
    const { fixture, element } = await render(OptionDialog);
    expect(element.querySelector('dialog')).toBeNull();
    TestBed.inject(OptionChoiceService).choice.set({
      productId: 'zip-travel-hoodie',
      color: 'Maroon',
    });
    await fixture.whenStable();
    clickText(element, 'Add to bag');
    await fixture.whenStable();
    const cart = TestBed.inject(CartService);
    expect(element.textContent).toContain('Choose a size first.');
    expect(cart.count()).toBe(0);
    element.querySelector<HTMLInputElement>('input[name="size"][value="M"]')!.click();
    await fixture.whenStable();
    clickText(element, 'Add to bag');
    await fixture.whenStable();
    expect(cart.items()[0].variant).toMatchObject({ color: 'Maroon', size: 'M' });
    expect(cart.isOpen()).toBe(true);
    expect(element.querySelector('dialog')).toBeNull();
  });
});
