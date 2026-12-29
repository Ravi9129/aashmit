import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavMenu } from '@shared/models/navigation.model';
import { MegaMenu } from './mega-menu';

describe('MegaMenu', () => {
  it('lists every link of the menu plus a link to all of it', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MegaMenu);
    const menu: NavMenu = {
      label: 'Toys',
      path: '/toys',
      allLabel: 'View all toys',
      links: [{ label: 'Puzzles', path: '/toys/puzzles' }],
    };
    fixture.componentRef.setInput('menu', menu);
    await fixture.whenStable();
    const links: HTMLAnchorElement[] = [...fixture.nativeElement.querySelectorAll('a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/toys/puzzles', '/toys']);
  });
});
