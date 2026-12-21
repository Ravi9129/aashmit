import { Routes } from '@angular/router';

const loadComponent = () =>
  import('./components/jewellery-page/jewellery-page').then((m) => m.JewelleryPage);

export const JEWELLERY_ROUTES: Routes = [
  { path: 'jewellery', title: 'Artificial jewellery | Aasmit', loadComponent },
  { path: 'jewellery/:category', title: 'Artificial jewellery | Aasmit', loadComponent },
];
