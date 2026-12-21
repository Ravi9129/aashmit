import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'faq', renderMode: RenderMode.Prerender },
  { path: 'privacy-policy', renderMode: RenderMode.Prerender },
  { path: 'terms-and-conditions', renderMode: RenderMode.Prerender },
  { path: 'products', renderMode: RenderMode.Server },
  { path: 'clothing', renderMode: RenderMode.Server },
  { path: 'clothing/:category', renderMode: RenderMode.Server },
  { path: 'jewellery', renderMode: RenderMode.Server },
  { path: 'jewellery/:category', renderMode: RenderMode.Server },
  // Personal to each shopper, so it is rendered in the browser.
  { path: 'dashboard', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
