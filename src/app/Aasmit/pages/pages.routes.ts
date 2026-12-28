import { Routes } from '@angular/router';

export const PAGE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Aasmit | Clothing and Artificial Jewellery',
    loadComponent: () => import('./components/home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: 'dashboard',
    title: 'My account | Aasmit',
    loadComponent: () =>
      import('./components/dashboard-page/dashboard-page').then((m) => m.DashboardPage),
  },
  {
    path: 'contact',
    title: 'Contact us | Aasmit',
    loadComponent: () =>
      import('./components/contact-page/contact-page').then((m) => m.ContactPage),
  },
  {
    path: 'sitemap',
    title: 'All pages | Aasmit',
    loadComponent: () =>
      import('./components/sitemap-page/sitemap-page').then((m) => m.SitemapPage),
  },
  {
    path: 'faq',
    title: 'FAQs | Aasmit',
    loadComponent: () => import('./components/faq-page/faq-page').then((m) => m.FaqPage),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy policy | Aasmit',
    loadComponent: () =>
      import('./components/privacy-policy-page/privacy-policy-page').then(
        (m) => m.PrivacyPolicyPage,
      ),
  },
  {
    path: 'terms-and-conditions',
    title: 'Terms and conditions | Aasmit',
    loadComponent: () =>
      import('./components/terms-conditions-page/terms-conditions-page').then(
        (m) => m.TermsConditionsPage,
      ),
  },
  {
    path: '**',
    title: 'Page not found | Aasmit',
    loadComponent: () =>
      import('./components/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
];
