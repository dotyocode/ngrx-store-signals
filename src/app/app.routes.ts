import { Routes } from '@angular/router';
import { Favorites } from './container/favorites/favorites';
import { Home } from './container/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: 'favorites',
    component: Favorites,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
