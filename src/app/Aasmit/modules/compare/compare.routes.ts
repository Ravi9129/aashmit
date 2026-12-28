import { Routes } from '@angular/router';

export const COMPARE_ROUTES: Routes = [
  {
    path: 'compare',
    title: 'Compare products | Aasmit',
    loadComponent: () =>
      import('./components/compare-page/compare-page').then((m) => m.ComparePage),
  },
];
