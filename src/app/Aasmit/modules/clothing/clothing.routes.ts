import { Routes } from '@angular/router';

const loadComponent = () =>
  import('./components/clothing-page/clothing-page').then((m) => m.ClothingPage);

export const CLOTHING_ROUTES: Routes = [
  { path: 'clothing', title: 'Clothing | Aasmit', loadComponent },
  { path: 'clothing/:category', title: 'Clothing | Aasmit', loadComponent },
];
