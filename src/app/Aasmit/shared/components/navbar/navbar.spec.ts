import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavMenu } from '@shared/models/navigation.model';
import { stubDialog } from '@shared/testing/stub-dialog';
import { Navbar } from './navbar';

const MENU: NavMenu = {
  label: 'Toys',
  path: '/toys',
  allLabel: 'View all toys',
  links: [{ label: 'Puzzles', path: '/toys/puzzles' }],
};

describe('Navbar', () => {
  const render = async () => {
    stubDialog();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    const fixture = TestBed.createComponent(Navbar);
    fixture.componentRef.setInput('menus', [MENU]);
    fixture.componentRef.setInput('groups', []);
    fixture.componentRef.setInput('bagCount', 0);
    fixture.componentRef.setInput('savedCount', 0);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const trigger = element.querySelector<HTMLButtonElement>('button.nav-item')!;
    const act = async (action: () => void) => {
      action();
      await fixture.whenStable();
      return element.querySelector('app-mega-menu') !== null;
    };
    return { fixture, element, trigger, act };
  };

  it('toggles a menu by click and closes it with Escape or a click outside', async () => {
    const { trigger, act } = await render();
    expect(await act(() => trigger.click())).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(await act(() => trigger.click())).toBe(false);

    await act(() => trigger.click());
    const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
    expect(await act(() => trigger.dispatchEvent(escape))).toBe(false);

    await act(() => trigger.click());
    expect(await act(() => document.body.click())).toBe(false);
  });

  it('opens on hover and stays open when the mouse then clicks', async () => {
    const { element, trigger, act } = await render();
    const enter = Object.assign(new Event('pointerenter'), { pointerType: 'mouse' });
    expect(await act(() => trigger.dispatchEvent(enter))).toBe(true);
    expect(await act(() => trigger.click())).toBe(true);
    expect(await act(() => element.dispatchEvent(new Event('mouseleave')))).toBe(false);
  });

  it('closes the menu after a link is chosen', async () => {
    const { element, trigger, act } = await render();
    await act(() => trigger.click());
    const link = element.querySelector<HTMLAnchorElement>('app-mega-menu li a')!;
    expect(link.getAttribute('href')).toBe('/toys/puzzles');
    expect(await act(() => link.click())).toBe(false);
  });

  it('shows the counts and asks to open the bag', async () => {
    const { fixture, element } = await render();
    let opened = 0;
    fixture.componentInstance.bagOpened.subscribe(() => opened++);
    expect(element.querySelector('.count')).toBeNull();
    fixture.componentRef.setInput('bagCount', 2);
    fixture.componentRef.setInput('savedCount', 5);
    await fixture.whenStable();
    expect(element.querySelector('.bag-button .count')?.textContent).toBe('2');
    expect(element.querySelector('.saved-link .count')?.textContent).toBe('5');
    element.querySelector<HTMLButtonElement>('.bag-button')!.click();
    expect(opened).toBe(1);
  });

  it('opens the mobile menu', async () => {
    const { fixture, element } = await render();
    element.querySelector<HTMLButtonElement>('.menu-button')!.click();
    await fixture.whenStable();
    expect(element.querySelector('dialog')?.open).toBe(true);
  });
});
