# Aasmit

Online store for clothing and artificial jewellery. Built with Angular 22 (standalone components, signals, server rendering).

```bash
npm install
ng serve     # http://localhost:4200
ng test
ng build
```

## Where is the code?

All store code is in `src/app/Aasmit`. Each component has its own folder with `.ts`, `.html`, `.css` and `.spec.ts` files.

### Pages

| Address                          | What it shows           | Folder in `src/app/Aasmit`                       |
| -------------------------------- | ----------------------- | ------------------------------------------------ |
| `/`                              | Home page               | `pages/components/home-page`                     |
| `/dashboard`                     | Shopper's account       | `pages/components/dashboard-page`                |
| `/faq`                           | FAQs                    | `pages/components/faq-page`                      |
| `/privacy-policy`                | Privacy policy          | `pages/components/privacy-policy-page`           |
| `/terms-and-conditions`          | Terms                   | `pages/components/terms-conditions-page`         |
| `/products`, `/products?q=ring`  | All products and search | `modules/dashboard/components/product-dashboard` |
| `/clothing`, `/clothing/hoodies` | Clothing                | `modules/clothing/components/clothing-page`      |
| `/jewellery`, `/jewellery/rings` | Jewellery               | `modules/jewellery/components/jewellery-page`    |
| Anything else                    | Page not found          | `pages/components/not-found-page`                |

### Home page, top to bottom

| Section on screen                          | Folder in `src/app/Aasmit`                             |
| ------------------------------------------ | ------------------------------------------------------ |
| Row of small category pictures             | `pages/components/home-page/sections/category-strip`   |
| Sliding banner                             | `pages/components/home-page/sections/hero-banner`      |
| Offers beside the banner                   | `pages/components/home-page/sections/offer-cards`      |
| Cards with four products each              | `pages/components/home-page/sections/shop-panels`      |
| Biggest savings, Most bought, New arrivals | `modules/dashboard/components/product-carousel`        |
| Match the mood                             | `pages/components/home-page/sections/mood-collections` |
| Cash on delivery, shipping, returns strip  | `pages/components/home-page/sections/trust-strip`      |
| Shop the full look                         | `pages/components/home-page/sections/full-look-banner` |
| Explore the range                          | `pages/components/home-page/sections/explore-products` |
| Worn and reviewed                          | `pages/components/home-page/sections/customer-reviews` |

### On every page

| Part                                       | Folder in `src/app/Aasmit`                                                                                                  |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Top message                                | `shared/components/announcement-bar`                                                                                        |
| Navbar, wide menu, mobile menu, search box | `shared/components/navbar`, `shared/components/mega-menu`, `shared/components/mobile-menu`, `shared/components/search-form` |
| Footer                                     | `shared/components/footer`                                                                                                  |
| Heading area of every page except home     | `shared/components/page-header`                                                                                             |
| Shopping bag panel                         | `modules/dashboard/components/cart-drawer`                                                                                  |
| Product card                               | `modules/dashboard/components/product-card`                                                                                 |

## What do I edit to change...

| Change                                                 | File                                                                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Colours, fonts, spacing                                | `src/styles.css`                                                                                         |
| Company name, email, free shipping amount, return days | `src/app/Aasmit/shared/data/site.config.ts`                                                              |
| Navbar and footer links                                | `src/app/Aasmit/shared/data/navigation.data.ts`                                                          |
| Banner, offers, moods, reviews                         | `src/app/Aasmit/pages/data/home.data.ts`                                                                 |
| FAQ text                                               | `src/app/Aasmit/pages/data/faq.data.ts`                                                                  |
| Policy text                                            | `src/app/Aasmit/pages/data/privacy-policy.data.ts`, `src/app/Aasmit/pages/data/terms-conditions.data.ts` |
| Clothing products                                      | `src/app/Aasmit/modules/clothing/data/clothing-products.data.ts`                                         |
| Jewellery products                                     | `src/app/Aasmit/modules/jewellery/data/jewellery-products.data.ts`                                       |

A product without `imageUrl` shows a drawing. Add `imageUrl` and the photo appears everywhere.

## Folder rules

- `shared` holds only what every part of the app needs. It never imports from `modules` or `pages`.
- `modules/<name>` holds one product area with its own `components`, `data`, `models`, `services` and routes.
- `modules/dashboard` holds everything common to products: card, grid, filters, bag, wishlist and search.
- `pages` holds pages that are not a product area, and their sections.
- Import across folders with `@shared/...`, `@modules/...` and `@pages/...`.

## Connecting the backend

Products and page content reach the components as signals from these services, so only the services change (navbar and footer links are plain settings in `navigation.data.ts`):

- `src/app/Aasmit/modules/clothing/services/clothing.service.ts`
- `src/app/Aasmit/modules/jewellery/services/jewellery.service.ts`
- `src/app/Aasmit/pages/services/page-content.service.ts`

The bag and wishlist are saved in the browser for now, by `cart.service.ts` and `wishlist.service.ts` in `modules/dashboard/services`.

## Adding a product module

1. Copy the structure of `modules/jewellery` to `modules/<name>`.
2. Add the new department to `Department` in `shared/models/product.model.ts`.
3. Add its service to `modules/dashboard/services/catalog.service.ts`, so search, bag and home page include it.
4. Add its routes to `src/app/app.routes.ts` and `src/app/app.routes.server.ts`.
5. Add its links to `navigation.data.ts` and its tab to `modules/dashboard/components/product-filters/product-filters.ts`.

## Before going live

- Replace the placeholders in `site.config.ts`, and have the policy texts checked by a legal adviser.
- Replace the sample products, offers, reviews and orders.
- Add the real domain to `security.allowedHosts` in `angular.json`. Other hosts are refused.
