import { NavLink } from '../interfaces/navigation-links.interface';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/', exact: true },
  { label: 'Favorites', path: '/favorites', exact: false },
];
