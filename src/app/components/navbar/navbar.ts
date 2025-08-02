import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavLink } from '../../utils/interfaces/navigation-links.interface';
import { NAV_LINKS } from '../../utils/mocks/navigation.mock';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  links: NavLink[] = NAV_LINKS;
}
