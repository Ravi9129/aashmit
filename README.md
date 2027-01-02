# Aasmit

Online store for clothing and artificial jewellery, ready for other sellers and brands. Built with Angular 22 (standalone components, signals, server rendering).

```bash
npm install
ng serve     # http://localhost:4200
ng test
ng build
```

## Where is the code?

All store code is in `src/app/Aasmit`. Each component has its own folder with `.ts`, `.html`, `.css` and `.spec.ts` files.

### Pages

| Address                                            | What it shows                    | Folder in `src/app/Aasmit`                                       |
| -------------------------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `/`                                                | Home page                        | `pages/components/home-page`                                     |
| `/dashboard`                                       | Shopper's account                | `pages/components/dashboard-page`                                |
| `/faq`                                             | FAQs                             | `pages/components/faq-page`                                      |
| `/privacy-policy`                                  | Privacy policy                   | `pages/components/privacy-policy-page`                           |
| `/terms-and-conditions`                            | Terms                            | `pages/components/terms-conditions-page`                         |
| `/products`, `/products?q=ring`                    | All products and search          | `modules/products/product-list/components/product-list-page`     |
| `/products/zip-travel-hoodie`                      | One product                      | `modules/products/product-detail/components/product-detail-page` |
| `/brands/aasmit`                                   | One brand                        | `modules/brands/components/brand-page`                           |
| `/categories`                                      | All departments and categories   | `modules/products/categories/components/category-list-page`      |
| `/category/clothing`, `/category/clothing/hoodies` | Any department or category       | `modules/products/categories/components/category-page`           |
| `/compare`                                         | Up to four products side by side | `modules/products/compare/components/compare-page`               |
| `/offers`                                          | Coupons and savings              | `modules/offers/components/offers-page`                          |
| `/brands`                                          | All brands                       | `modules/brands/components/brand-list-page`                      |
| `/stores/aasmit`                                   | One store, with a follow button  | `modules/stores/components/store-page`                           |
| `/style-guide`                                     | Articles with products           | `modules/articles/components/article-list-page`                  |
| `/track-order`                                     | Tracking without signing in      | `modules/order-tracking/components/track-order-page`             |
| `/shared-list?ids=...`                             | Saved products someone shared    | `modules/shared-lists/components/shared-list-page`               |
| `/contact`                                         | Contact                          | `pages/components/contact-page`                                  |
| `/sitemap`                                         | Links to all pages               | `pages/components/sitemap-page`                                  |
| Anything else                                      | Page not found                   | `pages/components/not-found-page`                                |

### Shopping and account

| Address                                    | What it shows                             | Folder in `src/app/Aasmit`                                           |
| ------------------------------------------ | ----------------------------------------- | -------------------------------------------------------------------- |
| `/checkout`                                | Address, coupon, payment                  | `modules/orders/components/checkout-page`                            |
| `/order-placed/...`                        | Order placed                              | `modules/orders/components/order-placed-page`                        |
| `/sign-in`, `/sign-up`, `/forgot-password` | Account of a shopper                      | `users/core/components`                                              |
| `/orders`, `/orders/...`                   | Orders, tracking, cancel, return          | `users/components/orders-page`, `users/components/order-detail-page` |
| `/orders/.../receipt`                      | Receipt to print or save as PDF           | `modules/receipts/components/order-receipt-page`                     |
| `/rewards`                                 | Reward points                             | `modules/rewards/components/rewards-page`                            |
| `/wallet`                                  | Money for the next order                  | `modules/wallet/components/wallet-page`                              |
| `/gift-cards`                              | Buy a gift card                           | `modules/gift-cards/components/gift-cards-page`                      |
| `/invite`                                  | Invite friends                            | `modules/referrals/components/invite-page`                           |
| `/my-reviews`                              | Reviews to write, and written ones        | `modules/my-reviews/components/my-reviews-page`                      |
| `/security`                                | Password, download data, close account    | `users/components/security-page`                                     |
| `/notifications`                           | News about orders, refunds and stock      | `modules/notifications/components/notifications-page`                |
| `/followed-stores`                         | Stores the shopper follows                | `modules/stores/components/followed-stores-page`                     |
| `/addresses`, `/profile`                   | Addresses and details                     | `users/components/addresses-page`, `users/components/profile-page`   |
| `/payments`, `/support`                    | Payments and refunds, questions to Aasmit | `users/components/payments-page`, `users/components/support-page`    |
| `/seller/register`                         | Register a store                          | `seller/components/seller-register-page`                             |

### Team areas

Each area has its own layout and menu. The addresses are in the routes file, the menu in `data/<area>-navigation.data.ts`.

| Area        | Who uses it                                                                                                                    | Routes                        | Layout                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- | -------------------------------------- |
| `/master`   | Controls everything: sellers, brands, products, orders, customers, support, reports, staff, and one payment page for each role | `master/master.routes.ts`     | `master/core/components/master-layout` |
| `/seller`   | Our own store and other sellers: products, stock, orders, returns, brands, payments, reports                                   | `seller/seller.routes.ts`     | `seller/core/components/seller-layout` |
| `/vendor`   | Suppliers of stock for our own store: purchase orders, bills, payments                                                         | `vendor/vendor.routes.ts`     | `vendor/core/components/vendor-layout` |
| `/logistic` | Couriers, shipments, return pickups, cash on delivery                                                                          | `logistic/logistic.routes.ts` | `logistic/components/logistic-layout`  |

Order and return pages are the same components in every area (`modules/orders/components/team-orders-page`, `team-order-page`, `team-returns-page`). The route data says which orders are shown and which steps are allowed.

### Sign-in of each role

Every role has its own pages and its own session, so a seller can be signed in as a seller and as a shopper in the same browser. One email can have an account for each role.

| Role     | Sign-in             | Forgotten password          | New account                              |
| -------- | ------------------- | --------------------------- | ---------------------------------------- |
| Shopper  | `/sign-in`          | `/forgot-password`          | `/sign-up`                               |
| Seller   | `/seller/sign-in`   | `/seller/forgot-password`   | `/seller/register`, then master approves |
| Vendor   | `/vendor/sign-in`   | `/vendor/forgot-password`   | Master adds it in `/master/vendors`      |
| Delivery | `/logistic/sign-in` | `/logistic/forgot-password` | Test user only for now                   |
| Master   | `/master/sign-in`   | `/master/forgot-password`   | The owner adds staff in `/master/staff`  |

The pages share these parts from `users/core/components`:

| Part                                | Folder                 |
| ----------------------------------- | ---------------------- |
| Email and password, test users      | `sign-in-form`         |
| Email, code, new password, finished | `password-reset`       |
| 6-digit code                        | `otp-form`             |
| New password, typed twice           | `password-fields`      |
| "Finished" message                  | `account-confirmation` |
| Look of the team pages              | `team-account-frame`   |

### Test logins

These accounts are only for trying the site. They protect nothing, so never use a real email or password here, and remove them before going live.

| User                    | Sign-in page        | Email                    | Password   | What to try                                                    |
| ----------------------- | ------------------- | ------------------------ | ---------- | -------------------------------------------------------------- |
| Sample shopper          | `/sign-in`          | `shopper@aasmit.test`    | `Test@123` | Shopping, orders, returns, payments and refunds                |
| Second shopper          | `/sign-in`          | `shopper2@aasmit.test`   | `Test@123` | A new shopper without orders                                   |
| Aasmit store team       | `/seller/sign-in`   | `store@aasmit.test`      | `Test@123` | Our own products, stock and orders                             |
| Meera Crafts (sample)   | `/seller/sign-in`   | `seller@aasmit.test`     | `Test@123` | Another seller with its own brand and payouts                  |
| North Loom (sample)     | `/seller/sign-in`   | `new-seller@aasmit.test` | `Test@123` | A seller who waits for approval                                |
| Shree Textiles (sample) | `/vendor/sign-in`   | `vendor@aasmit.test`     | `Test@123` | Supplies stock to the Aasmit store and sends bills             |
| Delivery team           | `/logistic/sign-in` | `delivery@aasmit.test`   | `Test@123` | Shipments, return pickups and cash on delivery                 |
| Master team (owner)     | `/master/sign-in`   | `master@aasmit.test`     | `Test@123` | Controls sellers, brands, products, orders, payments and rules |
| Order staff (sample)    | `/master/sign-in`   | `staff@aasmit.test`      | `Test@123` | Master area with only orders, returns and support              |

On `/sign-in`, choose **Add test orders** first. It adds orders in every stage, so every payment page has something to try.

### Product page, top to bottom

| Section                              | Folder in `src/app/Aasmit`                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------------------------- |
| Bar that stays on top when scrolling | `modules/products/product-detail/components/product-detail-page/sections/buy-bar`             |
| Pictures                             | `modules/products/product-detail/components/product-detail-page/sections/product-gallery`     |
| Brand, title, rating, price          | `modules/products/product-detail/components/product-detail-page/sections/product-heading`     |
| Colour and size                      | `modules/products/product-detail/components/product-detail-page/sections/product-options`     |
| Compare                              | `modules/products/compare`                                                                    |
| Share                                | `modules/products/product-detail/components/product-detail-page/sections/product-share`       |
| Time left of a deal                  | `modules/deals/components/deal-countdown`                                                     |
| Delivery date by PIN code            | `modules/delivery/components/delivery-check`                                                  |
| Tell me when it is back              | `modules/products/product-detail/components/product-detail-page/sections/stock-alert-button`  |
| Goes well with this                  | `modules/products/product-detail/components/product-detail-page/sections/bought-together`     |
| Stock, quantity, buy buttons         | `modules/products/product-detail/components/product-detail-page/sections/product-purchase`    |
| Buy more, save more                  | `modules/quantity-offers/components/quantity-offer-list`                                      |
| Coupons                              | `modules/products/product-detail/components/product-detail-page/sections/product-offers`      |
| Delivery, returns, seller            | `modules/products/product-detail/components/product-detail-page/sections/product-promises`    |
| Description and details              | `modules/products/product-detail/components/product-detail-page/sections/product-description` |
| Size guide                           | `modules/products/size-guide/components/size-guide`                                           |
| Reviews                              | `modules/reviews/components/product-reviews`                                                  |
| Questions                            | `modules/reviews/components/product-questions`                                                |

### Home page, top to bottom

| Section on screen                          | Folder in `src/app/Aasmit`                                   |
| ------------------------------------------ | ------------------------------------------------------------ |
| Row of small category pictures             | `pages/components/home-page/sections/category-strip`         |
| Sliding banner                             | `pages/components/home-page/sections/hero-banner`            |
| Offers beside the banner                   | `pages/components/home-page/sections/offer-cards`            |
| Limited-time deals, Recently viewed        | `modules/products/product-cards/components/product-carousel` |
| Cards with four products each              | `pages/components/home-page/sections/shop-panels`            |
| Biggest savings, Most bought, New arrivals | `modules/products/product-cards/components/product-carousel` |
| Match the mood                             | `pages/components/home-page/sections/mood-collections`       |
| Shop the full look                         | `pages/components/home-page/sections/full-look-banner`       |
| Explore the range                          | `pages/components/home-page/sections/explore-products`       |
| Worn and reviewed                          | `pages/components/home-page/sections/customer-reviews`       |

### On every page

| Part                                      | Folder in `src/app/Aasmit`                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| Top message                               | `shared/components/announcement-bar`                                                       |
| Navbar, wide menu, mobile menu            | `shared/components/navbar`, `shared/components/mega-menu`, `shared/components/mobile-menu` |
| Search box with suggestions               | `modules/search/components/search-form`                                                    |
| Search by voice                           | `modules/search/components/voice-search`                                                   |
| "Deliver to" with the PIN code            | `modules/delivery/components/delivery-location`                                            |
| Help button with ready answers            | `modules/help-assistant/components/help-assistant`                                         |
| Bar of products to compare                | `modules/products/compare/components/compare-bar`                                          |
| Quick view of a product                   | `modules/products/quick-view/components/quick-view-dialog`                                 |
| Cash on delivery, shipping, returns strip | `pages/components/store-layout/sections/trust-strip`                                       |
| News by email                             | `modules/newsletter/components/newsletter-form`                                            |
| Logo                                      | `shared/components/brand-logo`, pictures in `public/images`                                |
| Footer                                    | `shared/components/footer`                                                                 |
| Heading area of every page except home    | `shared/components/page-header`                                                            |
| Colour and size window of a card          | `modules/products/bag/components/option-dialog`                                            |
| Shopping bag panel                        | `modules/products/bag/components/cart-drawer`                                              |
| Product card                              | `modules/products/product-cards/components/product-card`                                   |

## How the marketplace works

Aasmit starts as its own brand. `/master/control` decides what else shoppers see:

| Switch                 | Off (now)                      | On                            |
| ---------------------- | ------------------------------ | ----------------------------- |
| Other sellers can sell | Only the Aasmit store sells    | Approved sellers sell too     |
| Other brands are shown | Only the Aasmit brand is shown | Every approved brand is shown |

1. A seller applies at `/seller/register`. The master team approves in `/master/sellers`.
2. The seller asks for a brand. The master team approves in `/master/brands`.
3. The seller adds products under that brand. The master team approves in `/master/products`.
4. A shopper sees a product only when it is live, its brand is on, its seller is approved and the switches allow it. This one rule is in `modules/products/catalog/services/catalog.service.ts`.
5. A bag with products of two sellers becomes two orders (`modules/orders/services/checkout.service.ts`).
6. Order steps: placed, confirmed, packed, shipped, out for delivery, delivered. Steps cannot be skipped (`modules/orders/services/order.service.ts`).
7. Every role has its own payment page. They are never mixed.

| Who      | Own page           | Master page             | Flow                                                                                |
| -------- | ------------------ | ----------------------- | ----------------------------------------------------------------------------------- |
| Shopper  | `/payments`        | `/master/refunds`       | A cancelled or returned order is refunded. Cash orders need a UPI ID.               |
| Seller   | `/seller/payments` | `/master/payouts`       | After the return days, minus commission and fee. The bank account is checked first. |
| Vendor   | `/vendor/payments` | `/master/vendor-bills`  | Bill for received stock, approve, pay.                                              |
| Delivery | `/logistic/cash`   | `/master/cash-deposits` | Couriers deposit cash. Only then is the seller of a cash order paid.                |

8. Cash on delivery can be stopped for everything (`/master/control`), for one seller (`/master/sellers`) or for one product (product form). The rule is in `modules/orders/services/cash-on-delivery.service.ts`.
9. Staff open only the parts of `/master` the owner chose (`master/core/services/master-access.service.ts`).

Each colour and size of a product has its own stock (`variants` in `shared/models/product.model.ts`).

## Feature modules

Every feature has its own folder in `src/app/Aasmit/modules`.

| Feature                                                                      | Module                                              | Who controls it                                                              |
| ---------------------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------- |
| Limited-time deals. The old price comes back by itself                       | `deals`                                             | `/seller/deals`, `/master/deals`                                             |
| Search that forgives spelling mistakes, with suggestions and recent searches | `search`                                            |                                                                              |
| Compare products                                                             | `products/compare`                                  |                                                                              |
| Expected delivery date, and areas without delivery                           | `delivery`                                          | `/logistic/areas`, `/master/areas`                                           |
| Reward points, ready after the return days                                   | `rewards`                                           | `/master/control`                                                            |
| Notifications, made from orders, refunds and stock                           | `notifications`                                     |                                                                              |
| Home page banners and the top message                                        | `banners`                                           | `/master/banners`                                                            |
| Reviews with photos, "verified buyer" and filters                            | `reviews`                                           | `/master/reviews`                                                            |
| Who changed what in the master area                                          | `activity`                                          | `/master/activity`                                                           |
| Gift packing, buy again, returns and exchanges                               | `orders`                                            | `/master/control`, return pages                                              |
| Logo, theme, fonts and text size of the whole store                          | `appearance`                                        | `/master/appearance`                                                         |
| Online payment with Razorpay                                                 | `payments`, `src/server/payments`                   | `/master/control`, keys in `.env`                                            |
| Receipts with their own number                                               | `receipts`                                          | Order page of the shopper, seller and master                                 |
| Filters, save for later, stock alerts, recently viewed                       | `products`                                          |                                                                              |
| Find my size, from the size guide                                            | `products/size-finder`                              |                                                                              |
| Message when the price drops                                                 | `products/price-alerts`                             |                                                                              |
| Up to three delivery tries, then back to the seller                          | `failed-deliveries`                                 | Order page in `/logistic/shipments`                                          |
| Parcel label with barcode                                                    | `shipping-label`                                    | Order page of every team                                                     |
| Orders as a file for Excel                                                   | `order-export`                                      | Order list of every team                                                     |
| What to order again, from the sales                                          | `stock-planning`                                    | `/master/stock-planning`                                                     |
| 360° view, zoom and full-screen pictures                                     | `products/product-viewer`                           | "360° photo addresses" in the product form                                   |
| Look at a product without leaving the list                                   | `products/quick-view`                               |                                                                              |
| Buy more, save more, for the whole bag                                       | `quantity-offers`                                   | `/master/quantity-offers`                                                    |
| Products shown first as "Sponsored"                                          | `promotions`                                        | `/seller/promotions`, `/master/promotions`                                   |
| Page with all offers                                                         | `offers`                                            | `/master/coupons`                                                            |
| Tracking with order number and phone                                         | `order-tracking`                                    |                                                                              |
| Store pages and followed stores                                              | `stores`                                            |                                                                              |
| Style guide articles                                                         | `articles`                                          | `/master/articles`                                                           |
| News by email                                                                | `newsletter`                                        | `/master/newsletter`                                                         |
| Same names, strange prices, sold out products, many returns                  | `store-checks`                                      | `/master/checks`                                                             |
| Wallet: gift cards, invites and returned money, used at checkout             | `wallet`                                            |                                                                              |
| Gift cards                                                                   | `gift-cards`                                        | `/master/gift-cards`                                                         |
| Invite a friend, both get money after the return days                        | `referrals`                                         | `/master/control`                                                            |
| Help that answers from the orders of the shopper                             | `help-assistant`                                    |                                                                              |
| Change address or note until the order is packed                             | `order-changes`                                     |                                                                              |
| Link to a list of saved products                                             | `shared-lists`                                      |                                                                              |
| What shoppers search for, and what they do not find                          | `search-insights`                                   | `/master/searches`                                                           |
| Confirm and pack many orders at once, with a pick list to print              | `packing`                                           | `/seller/packing`                                                            |
| Delivery list for each courier, with the cash to collect                     | `run-sheets`                                        | `/logistic/run-sheet`                                                        |
| Numbers of sellers, couriers and vendors                                     | `performance`                                       | `/master/performance`, `/seller/performance`, `/logistic/performance`        |
| Prices of vendors, compared when stock is ordered                            | `vendor-prices`                                     | `/vendor/prices`, `/master/vendors`                                          |
| One shopper: orders, messages, team notes, cash on delivery on or off        | `customer-care`                                     | `/master/customers`                                                          |
| News for sellers, vendors and the delivery team                              | `team-notices`                                      | `/master/notices`                                                            |
| Own name, email and password of a team member                                | `team-account`                                      | `/seller/account`, `/vendor/account`, `/logistic/account`, `/master/account` |
| Levels with extra reward points                                              | `membership`                                        | `/master/membership`                                                         |
| Find a present by price, kind and size                                       | `gift-finder`                                       |                                                                              |
| Delivery day and time at checkout                                            | `delivery/components/delivery-choice`               | Seen in the order and in `/logistic/run-sheet`                               |
| What reviews talk about most                                                 | `reviews/components/review-highlights`              |                                                                              |
| Pieces bought in the last 30 days                                            | `products/popularity`                               |                                                                              |
| Score of each product page, with what to add                                 | `listing-quality`                                   | `/seller/listing-quality`                                                    |
| Why products come back                                                       | `return-insights`                                   | `/seller/return-reasons`, `/master/return-reasons`                           |
| Products for one occasion or theme                                           | `products/collections`                              | `/master/collections`                                                        |
| Earlier prices of a product                                                  | `products/price-history`                            | Saved when a price changes or a deal starts                                  |
| How it fits, told by buyers                                                  | `reviews/components/fit-summary`                    |                                                                              |
| Ask for a price for many pieces                                              | `bulk-orders`                                       | `/master/bulk-orders`                                                        |
| Discount for paying online                                                   | `orders/services/checkout.service.ts`               | `/master/control`, 0 switches it off                                         |
| "Add a little more" for a coupon, and links by price                         | `offers/components/coupon-progress`, `budget-links` |                                                                              |
| Sign-ins of the delivery team                                                | `logistic/components/delivery-staff-page`           | `/master/delivery-staff`                                                     |
| What Aasmit earned                                                           | `earnings`                                          | `/master/earnings`                                                           |
| Reviews to write                                                             | `my-reviews`                                        |                                                                              |

A seller can take the whole store off sale for a while with holiday mode in `/seller/store` (`seller/components/holiday-mode`).

Sellers can add many products from a CSV file in `/seller/products/upload` (`seller/components/bulk-upload-page`).

A seller gives coupons for the own products in `/seller/coupons` (`seller/components/seller-coupons-page`) and pays for them. Coupons in `/master/coupons` are paid by Aasmit.

The wallet pays before cash or online money. When an order is returned, cash and online money go back first, and the rest returns to the wallet (`modules/wallet/services/wallet.service.ts`).

An order gets a delivery code when it is out for delivery. The shopper sees it in the order, and the courier needs it to mark the order as delivered (`modules/orders/utils/delivery-code.ts`).

Stock from a vendor is counted when it arrives (`vendor/components/receive-stock-form`). Only good pieces go into the stock and into the bill.

An exchange or replacement takes the new piece out of stock when the return is accepted.

## What do I edit to change...

| Change                                         | File                                                                                                            |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| First colours and fonts, spacing               | `src/styles.css` (then change them in `/master/appearance`)                                                     |
| Ready-made themes and fonts to choose from     | `src/app/Aasmit/modules/appearance/data`                                                                        |
| Form of the order number                       | `src/app/Aasmit/modules/orders/services/order-number.service.ts`                                                |
| Text size after sign-in                        | `src/app/Aasmit/shared/components/console-layout/console-layout.css`                                            |
| Built-in logo (A + asmit), light and dark      | `public/images/aasmit-logo.svg`, `aasmit-logo-light.svg`. Originals and PNG in `src/app/assets`                 |
| Browser tab icon                               | `public/favicon.svg`, `public/favicon.ico`                                                                      |
| Company name, address, email                   | `src/app/Aasmit/shared/data/site.config.ts`                                                                     |
| First delivery charge, return days, commission | `src/app/Aasmit/master/data/marketplace-settings.data.ts` (then change them in `/master/control`)               |
| First delivery areas and days                  | `src/app/Aasmit/modules/delivery/data`                                                                          |
| Days to pack an order                          | `src/app/Aasmit/modules/packing/data/packing-days.data.ts`                                                      |
| When performance is shown as a problem         | `src/app/Aasmit/modules/performance/data/performance-limits.data.ts`                                            |
| Questions and words of the help button         | `src/app/Aasmit/modules/help-assistant/data/help-topics.data.ts`                                                |
| First coupons                                  | `src/app/Aasmit/master/data/coupons.data.ts`                                                                    |
| Test users                                     | `src/app/Aasmit/users/core/data/test-users.data.ts`                                                             |
| Size guide                                     | `src/app/Aasmit/modules/products/size-guide/data/size-guide.data.ts`                                            |
| Navbar and footer links                        | `src/app/Aasmit/shared/data/navigation.data.ts`                                                                 |
| First banners, offers, moods, reviews          | `src/app/Aasmit/pages/data/home.data.ts`                                                                        |
| FAQ text                                       | `src/app/Aasmit/pages/data/faq.data.ts`                                                                         |
| Policy text                                    | `src/app/Aasmit/pages/data/privacy-policy.data.ts`, `src/app/Aasmit/pages/data/terms-conditions.data.ts`        |
| First departments and categories               | `src/app/Aasmit/modules/products/categories/data/categories.data.ts` (then change them in `/master/categories`) |
| Products of our own brand                      | `src/app/Aasmit/modules/products/catalog/data/own-products.data.ts`                                             |

A product without photos shows a drawing. Add `imageUrl` for the main photo and `imageUrls` for each colour.

## Order and receipt numbers

`AA-C-10000001` is our mark, the first letter of the product category (C for clothing, J for jewellery) and a running number that starts with eight digits. When one order has products of several categories, the one with the highest amount gives the letter. The receipt has the same number: `RC-C-10000001`. The backend must give out the numbers later, because a browser only knows its own orders.

## Razorpay

1. Copy `.env.example` to `.env` and fill in the **test** key and secret from the Razorpay dashboard. `.env` is never pushed.
2. Start the store again. The checkout and the gift cards now open the Razorpay window. Without keys they open a built-in test window.

The browser asks our server (`src/server/payments`) to start the payment. After the payment the server checks the signature, asks Razorpay for the status and captures the money. The secret stays on the server.

Before real money:

- The amount still comes from the browser, so a shopper could change it. The backend must count the amount of each order itself. Until then live keys are refused, unless `RAZORPAY_ALLOW_LIVE=yes`.
- Add the Razorpay webhook in the backend, so an order is not lost when the shopper closes the page right after paying.
- Refunds are made in the Razorpay dashboard. Save their number in `/master/refunds`.

## Store design

`/master/appearance` changes the logo, theme, fonts and text size, `/master/banners` the banners with their photos. Every other colour is made from three: main, highlight and page (`modules/appearance/utils/theme-variables.ts`). Colours that make words hard to read are refused. Components use the variables of `src/styles.css`, never a brand colour directly.

Like all data, the design is saved in the browser of the master team for now. Shoppers see it on their devices when the backend is ready.

## Folder rules

- `shared` holds only common UI, such as buttons, form fields and tables, and small helpers. Features never go here. It never imports from `modules` or `pages`.
- `modules/<name>` holds one product area with its own `components`, `data`, `models`, `services` and routes.
- `modules/products` holds everything about products of **any** category. There is no folder for one category, such as clothing: departments and categories are data. Its sub-features each have their own `components`, `services`, `data` and `models`:
  - `catalog`: all products, what shoppers may see, stock, recently viewed
  - `categories`: departments, categories, their pages and menus
  - `product-cards`: card, row, grid, picture and price
  - `product-list`: list page, filters on the left (`filter-panel`, `filter-group`, `chosen-filters`) and sort
  - `product-detail`: the page of one product and its sections
  - `product-viewer`: zoom, full screen and 360° view
  - `collections`: products for one occasion, from any category
  - `price-history`: earlier prices of a product
  - `popularity`: how often a product was bought lately
  - `bag`, `wishlist`, `compare`, `quick-view`, `price-alerts`, `size-guide`, `size-finder`
- `pages` holds pages that are not a product area, and their sections.
- `modules/brands`, `modules/orders`, `modules/reviews`, `modules/reports` and `modules/support` hold what several areas share.
- `users`, `seller`, `vendor`, `logistic` and `master` hold the pages of one kind of user. `core` has the layout, sign-in and guards.
- One component does one job. A page only puts its sections together.
- Import across folders with `@shared/...`, `@modules/...`, `@pages/...`, `@users/...`, `@seller/...`, `@vendor/...`, `@logistic/...` and `@master/...`.

## Connecting the backend

There is no backend yet. Orders, products, sellers and settings are saved **in the browser**, so each browser has its own copy. `/sign-in` has buttons to add test orders and to clear everything.

- Services give components signals, so only the files in `services` folders change. Those that call `LocalCollectionService` or `StorageService` save in the browser now and should call the API instead.
- `users/core/services/session.service.ts` keeps who is signed in. `test-user.service.ts` checks test users, and `one-time-code.service.ts` makes the codes and shows them on the page. Replace all three with the API. Passwords are saved unprotected in the browser now, so never use a real one.
- The rules in the services (stock, prices, coupons, order steps, roles) must be checked again on the server. A browser can be changed by its user.
- Gift card codes, the wallet balance, invites and delivery codes are worth money. The server must create and check them.
- Search by voice uses the speech service of the browser, so the sound can go to the maker of the browser. Say so in the privacy policy.
- Still needs the backend: counting the amount of an online payment, sending codes, product photo upload, a safe place for review photos (now small copies in the browser), a real activity log, emails and SMS, PAN and bank details of sellers, courier booking, GST invoices.

## Adding a category

No code is needed. Open `/master/categories`, add the department when it is new, then the category. Sellers can choose it at once. Shoppers see it in the menus, filters, search and home page as soon as it has a live product.

- Give it a photo address, or choose a drawing. "Parcel" fits every kind of product.
- For sizes that need help, choose a size guide. A new size table goes in `modules/products/size-guide/data/size-guide.data.ts`.
- The navbar shows two departments and puts the others under "More".

## Before going live

- Replace the placeholders in `site.config.ts`, and have the policy texts checked by a legal adviser.
- Replace the sample products, offers and reviews, and remove the sample sellers, brands, vendors and accounts (`data` folders). Made-up reviews must not go live.
- Confirm the delivery charge, commission, return days, delivery days, reward points, gift packing price, invite amount and size guide. Ask a legal adviser about the rules for gift cards and a wallet.
- Add the real domain to `security.allowedHosts` in `angular.json`. Other hosts are refused.
