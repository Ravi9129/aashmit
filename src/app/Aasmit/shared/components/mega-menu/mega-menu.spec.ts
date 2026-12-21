import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NAV_MENUS } from '@shared/data/navigation.data';
import { MegaMenu } from './mega-menu';

describe('MegaMenu', () => {
  it('lists every link of the menu plus a link to all of it', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MegaMenu);
    const jewellery = NAV_MENUS[1];
    fixture.componentRef.setInput('menu', jewellery);
    await fixture.whenStable();
    const links: HTMLAnchorElement[] = [...fixture.nativeElement.querySelectorAll('a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      jewellery.path,
      ...jewellery.links.map((link) => link.path),
    ]);
  });
});
