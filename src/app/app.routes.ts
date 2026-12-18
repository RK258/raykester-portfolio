import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Ray Kester — Secure Development Engineer',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: '**',
    title: 'Page Not Found — Ray Kester',
    loadComponent: () =>
      import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
