import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterLinkWithHref } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { NavLink } from '../../utils/interfaces/navigation-links.interface';
import { NAV_LINKS } from '../../utils/mocks/navigation.mock';
import { Navbar } from './navbar';

describe('Navbar Component', () => {
  let fixture: ComponentFixture<Navbar>;
  let component: Navbar;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the Navbar component', () => {
    expect(component).toBeTruthy();
  });

  it('should render one <a> per link in NAV_LINKS', () => {
    const anchors = fixture.debugElement.queryAll(By.css('a'));
    expect(anchors.length).toBe(NAV_LINKS.length);
  });

  it('should configure each <a> with the correct routerLink path', () => {
    const linkDes = fixture.debugElement.queryAll(
      By.directive(RouterLinkWithHref)
    );
    const routerLinks = linkDes.map(
      (de) => de.injector.get(RouterLinkWithHref) as RouterLinkWithHref
    );

    expect(routerLinks.length).toBe(NAV_LINKS.length);

    routerLinks.forEach((rl, idx) => {
      const expected: NavLink = NAV_LINKS[idx];
      expect(rl['commands']).toEqual([expected.path]);
    });
  });

  it('should display the correct link labels', () => {
    const anchorEls = fixture.debugElement.queryAll(By.css('a'));
    anchorEls.forEach((de, idx) => {
      const expected: NavLink = NAV_LINKS[idx];
      expect(de.nativeElement.textContent.trim()).toBe(expected.label);
    });
  });
});
