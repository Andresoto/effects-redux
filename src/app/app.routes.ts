import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./users/list/list').then(m => m.List)
  },
  {
    path: 'user/:id',
    loadComponent: () => import('./users/user/user').then(m => m.User)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];
