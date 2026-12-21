import { TestBed } from '@angular/core/testing';
import { stubDialog } from '@shared/testing/stub-dialog';
import { Drawer } from './drawer';

describe('Drawer', () => {
  beforeEach(() => stubDialog());

  it('follows the open input and asks to close', async () => {
    const fixture = TestBed.createComponent(Drawer);
    let closeRequests = 0;
    fixture.componentInstance.closed.subscribe(() => closeRequests++);
    fixture.componentRef.setInput('heading', 'Your bag');
    fixture.componentRef.setInput('open', false);
    await fixture.whenStable();
    const dialog: HTMLDialogElement = fixture.nativeElement.querySelector('dialog');
    expect(dialog.open).toBe(false);

    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
    expect(dialog.open).toBe(true);

    dialog.querySelector<HTMLButtonElement>('header button')!.click();
    expect(closeRequests).toBe(1);
    dialog.querySelector<HTMLElement>('h2')!.click();
    expect(closeRequests).toBe(1);
    dialog.click();
    expect(closeRequests).toBe(2);

    fixture.componentRef.setInput('open', false);
    await fixture.whenStable();
    expect(dialog.open).toBe(false);
  });
});
