<div align="center">

<img src="public/assets/pixelmart-footer-mark.svg" alt="PixelMart logo" width="84" />

# PixelMart

**Digital Product Marketplace**

A multi-vendor marketplace where independent creators sell digital files, buyers pay and download them securely, and admins keep the catalogue trustworthy.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0e7490?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Better Auth](https://img.shields.io/badge/Better_Auth-JWT_%2B_JWKS-111827)](https://www.better-auth.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-13aa52?logo=mongodb&logoColor=white)](https://www.mongodb.com)

[**Live Website**](https://pixelmart-client.netlify.app) · [**Live API**](https://pixelmart-server.netlify.app) · [**Frontend Repository**](https://github.com/imamrakib354/PixelMart-Client) · [**Backend Repository**](https://github.com/imamrakib354/PixelMart-Server)

</div>

---

PixelMart has three kinds of users. **Buyers** discover, buy, download and review digital products. **Sellers** publish products and follow their sales and earnings. **Admins** approve sellers and products and monitor the platform.

I built the full application: this Next.js frontend, which also hosts authentication, and a separate Express REST API. The parts I would point a reviewer to first:

- **Authentication across two services.** Better Auth issues short-lived JWTs that the Express API verifies through a public JWKS endpoint.
- **Two payment gateways, Stripe and SSLCommerz.** A payment counts only after the API has checked it with the gateway. The browser redirect proves nothing.
- **Private file delivery.** Uploads go straight from the browser to a private bucket. Downloads are streamed only after a purchase check, so no storage link reaches the buyer.
- **AI product search with a working fallback.** Gemini chooses from real catalogue results. When it is unavailable, a rule-based search answers instead.
- **Dashboards built on real data.** Every figure is calculated from MongoDB, mostly with aggregation pipelines, not from sample numbers.

> [!NOTE]
> Payments run in test mode only. The code refuses live gateway credentials, so no real money can move.

## Table of Contents

- [Project Preview](#project-preview)
- [Overview](#overview)
- [Key Features](#key-features)
- [Role-Based Dashboards](#role-based-dashboards)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Engineering Highlights](#engineering-highlights)
- [Authentication and Authorization](#authentication-and-authorization)
- [Payment and Purchase Workflow](#payment-and-purchase-workflow)
- [Folder Structure](#folder-structure)
- [Routes](#routes)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Available Commands](#available-commands)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Quality and Limitations](#quality-and-limitations)
- [Author](#author)

## Project Preview

<table>
  <tr>
    <td width="50%" rowspan="4" valign="top" align="center">
      <strong>Homepage</strong><br />
      <img src="public/preview/home.jpg" alt="PixelMart homepage with search, featured, trending and new products, reviews and creators" />
    </td>
    <td width="50%" valign="top" align="center">
      <strong>Product details</strong><br />
      <img src="public/preview/product-details.jpg" alt="Product page with gallery, price, file details and reviews" />
    </td>
  </tr>
  <tr>
    <td valign="top" align="center">
      <strong>Checkout</strong><br />
      <img src="public/preview/checkout.jpg" alt="Checkout with Stripe and SSLCommerz options and the order summary" />
    </td>
  </tr>
  <tr>
    <td valign="top" align="center">
      <strong>Seller dashboard</strong><br />
      <img src="public/preview/seller-overview.jpg" alt="Seller overview with sales chart, product status and best sellers" />
    </td>
  </tr>
  <tr>
    <td valign="top" align="center">
      <strong>Admin dashboard</strong><br />
      <img src="public/preview/admin-overview.jpg" alt="Admin overview with revenue, registrations, categories and review queue" />
    </td>
  </tr>
</table>

<details>
<summary><strong>More public pages</strong>: explore, search, seller page, help center</summary>

| Explore products | Keyword search |
| :---: | :---: |
| <img src="public/preview/explore-products.jpg" alt="Explore page with AI search, categories, filters and product grid" /> | <img src="public/preview/keyword-search.jpg" alt="Explore page showing keyword search results" /> |
| **Seller page** | **Help Center** |
| <img src="public/preview/seller-public-page.jpg" alt="Public seller page with profile and products" /> | <img src="public/preview/help-center.jpg" alt="Help Center with common questions and AI assistant" /> |

</details>

<details>
<summary><strong>Buyer</strong>: overview, cart, purchases, payment result</summary>

| Buyer overview | My Cart |
| :---: | :---: |
| <img src="public/preview/buyer-overview.jpg" alt="Buyer overview with library, purchases and products to review" /> | <img src="public/preview/buyer-cart.jpg" alt="Cart with two products and the order summary" /> |
| **My Purchases** | **Payment result** |
| <img src="public/preview/buyer-purchases.jpg" alt="Purchases table with order details and downloads" /> | <img src="public/preview/payment-result.jpg" alt="Payment result page for a confirmed order" /> |

</details>

<details>
<summary><strong>Seller</strong>: products, add product, sales, earnings</summary>

| My Products | Add Product |
| :---: | :---: |
| <img src="public/preview/seller-products.jpg" alt="Seller product table with status tabs and actions" /> | <img src="public/preview/seller-add-product.jpg" alt="Form for a new product with images, file and pricing" /> |
| **Sales** | **Earnings** |
| <img src="public/preview/seller-sales.jpg" alt="Sales chart, top products and sales table" /> | <img src="public/preview/seller-earnings.jpg" alt="Monthly earning statements with commission breakdown" /> |

</details>

<details>
<summary><strong>Admin</strong>: applications, product review, orders, payments</summary>

| Seller applications | Product review |
| :---: | :---: |
| <img src="public/preview/admin-seller-applications.jpg" alt="Seller application list with review panel" /> | <img src="public/preview/admin-product-review.jpg" alt="Product details with approve, reject and archive actions" /> |
| **Orders** | **Payments** |
| <img src="public/preview/admin-orders.jpg" alt="Order management table" /> | <img src="public/preview/admin-payments.jpg" alt="Payment management with status tabs and validation details" /> |

</details>

The buyer, seller and admin screens use demo accounts and demo products. All screenshots are in [`public/preview`](public/preview).

## Overview

Selling a digital file is different from selling a parcel. Nothing is shipped, so the hard parts are trust and access: the buyer needs to know that the product is genuine, the seller needs to know that nobody gets the file without paying, and the platform has to divide every sale correctly.

PixelMart handles that whole path:

1. **A creator applies.** A buyer sends a seller application. An admin approves it or rejects it with a reason.
2. **The seller publishes.** A product has images, a price and one private file. It stays *pending* until an admin approves it, and every later edit goes back to review.
3. **Customers discover it.** They browse by category and filters, search by keyword, or describe what they need to the AI search.
4. **A buyer pays.** The API calculates the price, the gateway takes the payment, and the API confirms it with the gateway before anything unlocks.
5. **The buyer downloads and reviews.** Only verified buyers can download the file or write a review.
6. **The sale is divided.** Every order item stores the 10% platform commission and the seller's 90%, as they were on the day of the purchase.

**Categories:** Website Templates, UI Kits, Source Code, Graphics, Illustrations, E-books, Presentation Templates, Fonts & Icons.
**File formats:** ZIP, PDF, FIG, PSD and PPTX, up to 50 MB.

## Key Features

**Public marketplace**

- Homepage with featured, trending and new products, buyer reviews and top creators, all ranked by the API from ratings and paid sales
- Explore page with category, price, rating and file-type filters, sorting and pagination, all kept in the URL
- Product pages with an image gallery, file details, rating breakdown and filterable reviews
- Public seller pages, Help Center, About, Contact, Privacy and Terms
- Light and dark themes, responsive layouts, and motion that respects the visitor's reduced-motion setting

**Accounts**

- Email and password, or Google sign-in, with an optional profile photo
- Every new account is a buyer; roles can never be set or changed by the client
- Navigation, actions and dashboards that follow the role
- Blocked accounts cannot sign in, and lose API access at once

**Shopping and delivery**

- A saved cart for up to 20 products, checkout of selected items, and Buy Now for a single product
- Order summary calculated by the API, with a warning when a price has changed
- Payment by Stripe Checkout or SSLCommerz, and one result page for every payment state
- Order history, a library of purchased products and repeat downloads
- Verified-purchase reviews that buyers can write, edit and delete

**AI-powered features**

| Feature | What it does |
| --- | --- |
| AI product search | Turns a description such as "restaurant template under 1500 taka" (English or Bangla) into a catalogue search, and gives a short reason for each suggestion |
| Help Center assistant | Answers questions about PixelMart from a fixed set of facts, and says so when it does not know |
| Personal recommendations | Ranks products by the buyer's purchases and recent searches. This is database scoring, not AI |

If Gemini is slow, over its quota or down, the API tries a second model when one is configured. After that, product search falls back to a rule-based word search, and the Help Center shows a clear error beside its written questions. The browser never talks to Gemini directly.

## Role-Based Dashboards

| Capability | Guest | Buyer | Seller | Admin |
| --- | :---: | :---: | :---: | :---: |
| Browse, search and use the AI features | ✓ | ✓ | ✓ | ✓ |
| Cart, checkout and downloads | | ✓ | | |
| Write, edit and delete own reviews | | ✓ | | |
| Apply to become a seller | | ✓ | | |
| Publish and manage own products | | | ✓ | |
| See own sales, earnings and product reviews | | | ✓ | |
| Approve sellers, moderate products and reviews | | | | ✓ |
| Manage users, monitor orders and payments | | | | ✓ |

Roles are exclusive: an admin does not inherit buyer or seller abilities.

<details>
<summary><strong>Buyer dashboard</strong></summary>

- **Overview:** products owned, total spent, recent downloads, products not downloaded yet, recent purchases and products waiting for a review
- **My Purchases:** search, status and date filters, order and payment details, downloads
- **My Cart:** choose which products to buy now; products that are no longer for sale are marked
- **My Reviews:** write, edit and delete reviews, and see why an admin removed one
- **My Profile:** name, photo, phone and bio

</details>

<details>
<summary><strong>Seller dashboard</strong></summary>

- **Overview:** products by status, units sold and earnings over 3, 6 or 12 months, for the whole store or one product, plus best sellers
- **Add Product and My Products:** publish, view, edit, archive, unarchive and delete, with the admin's rejection or archive reason shown
- **Sales:** daily chart, top products and a searchable table for any period
- **Earnings:** monthly statements with gross sales, 10% commission and net earnings
- **Reviews:** rating breakdown and comments for each product
- **Seller Profile:** store description and contact details

</details>

<details>
<summary><strong>Admin dashboard</strong></summary>

- **Overview:** revenue, orders, registrations by role, products by category and the longest-waiting review items
- **User Management:** search, change roles, block and unblock
- **Seller Applications:** approve, or reject with a reason
- **Product Management:** full product review; approve, reject, archive or delete
- **Order and Payment Management:** read-only monitoring with gateway validation details; nobody can mark an order as paid by hand
- **Review Management:** remove a review with a reason

</details>

The frontend reads the role from the server-side session to choose the navigation, redirect visitors away from other roles' pages, and pick the right actions on shared pages. A product page, for example, shows Buy, Download, Manage or a disabled button depending on the viewer. This is only for usability. **The Express API checks the token, the current role and the ownership of the record on every protected request**, so skipping the interface gains nothing.

## Technology Stack

"Declared" is the range in [`package.json`](package.json). "Resolved" is the exact version locked in [`package-lock.json`](package-lock.json), which `npm ci` installs.

| Area | Package | Declared | Resolved | Purpose in PixelMart |
| --- | --- | --- | --- | --- |
| Framework | `next` | 16.5.1 | 16.5.1 | App Router, Server Components, Server Actions, route handlers |
| | `react`, `react-dom` | 19.3.1 | 19.3.1 | User interface |
| Language | `typescript` (dev) | ^5 | 5.9.3 | Strict type checking |
| Styling | `tailwindcss` (dev) | ^4 | 4.3.5 | Styling from semantic design tokens |
| UI components | `@base-ui/react` | ^1.10.0 | 1.10.0 | Accessible primitives behind the shadcn components |
| | `lucide-react` | ^1.94.0 | 1.94.0 | Icons (the dashboards also use a custom pixel icon set) |
| | `embla-carousel-react` | ^8.6.0 | 8.6.0 | Review slider on the homepage |
| Authentication | `better-auth` | ^1.7.31 | 1.7.31 | Email and Google sign-in, sessions, JWT and JWKS |
| Database | `@better-auth/mongo-adapter` | ^1.7.31 | 1.7.31 | Stores users and sessions |
| | `mongodb` | ^7.10.1 | 7.10.1 | Driver used by the authentication setup only |
| File storage | `@supabase/supabase-js` | ^2.120.1 | 2.120.1 | Direct browser upload to the private bucket |
| Charts | `recharts` | ^3.8.0 | 3.8.0 | Dashboard charts |
| Animation | `motion` | ^15.0.3 | 15.0.3 | Entrance and hover motion, loaded lazily |
| Notifications | `react-toastify` | ^11.2.0 | 11.2.0 | Success and error messages |
| Themes | `next-themes` | ^0.4.6 | 0.4.6 | Light and dark mode |
| Class names | `cn`, `class-variance-authority` | ^0.5.2, ^0.7.1 | 0.5.2, 0.7.1 | Merging classes and component variants |

Several areas deliberately have no library:

- **API communication:** native `fetch` behind two small helpers in [`lib/helpers/api-fetch.ts`](lib/helpers/api-fetch.ts)
- **State:** the URL, the server and local React state; there is no global store
- **Forms:** native `FormData` and small validation functions; the API validates everything again

<details>
<summary><strong>All other direct dependencies</strong></summary>

**dependencies**

| Package | Declared | Resolved | Use |
| --- | --- | --- | --- |
| `shadcn` | ^4.24.1 | 4.24.1 | Base stylesheet imported in `app/globals.css`, and the component CLI |
| `tw-animate-css` | ^1.5.0 | 1.5.0 | Animation utilities for dialogs and menus |
| `cmdk` | ^1.1.1 | 1.1.1 | Only in the generated `command` primitive, not used by a page |
| `input-otp` | ^1.5.0 | 1.5.0 | Only in the generated `input-otp` primitive, not used by a page |
| `react-day-picker` | ^10.0.3 | 10.0.3 | Only in the generated `calendar` primitive, not used by a page |
| `react-resizable-panels` | ^4.27.5 | 4.27.5 | Only in the generated `resizable` primitive, not used by a page |
| `@shadcn/react` | ^0.3.1 | 0.3.1 | Only in generated primitives, not used by a page |
| `shiki` | ^4.6.1 | 4.6.1 | Only in the generated `code-block` primitive, not used by a page |
| `date-fns` | ^4.4.0 | 4.4.0 | Installed, not imported by the source code |

**devDependencies**

| Package | Declared | Resolved | Use |
| --- | --- | --- | --- |
| `@tailwindcss/postcss` | ^4 | 4.3.5 | Tailwind CSS build plugin |
| `eslint` | ^10 | 10.17.0 | Linting |
| `eslint-config-next` | 16.5.1 | 16.5.1 | Next.js, React and TypeScript lint rules |
| `prettier` | ^3.10.3 | 3.10.3 | Formatting |
| `prettier-plugin-tailwindcss` | ^0.8.1 | 0.8.1 | Class name sorting |
| `@types/node` | ^20 | 20.19.43 | Node.js types |
| `@types/react`, `@types/react-dom` | ^19 | 19.3.4, 19.3.0 | React types |

</details>

## System Architecture

```mermaid
flowchart TD
  B["Browser: Client Components"]

  subgraph Next["Next.js server (this repository)"]
    P["Server Components, Server Actions, route handlers"]
    BA["Better Auth: sessions, JWT, JWKS"]
  end

  API["Express REST API (backend repository)"]
  DB[("MongoDB")]
  SB[("Supabase private bucket")]
  PAY["Stripe and SSLCommerz"]
  AI["Google Gemini"]
  IMG["ImgBB: public images"]

  B -->|"pages, actions, downloads"| P
  B -->|"sign in, session cookie"| BA
  B -->|"product file, one-time token"| SB
  B -->|"hosted payment page"| PAY
  P -->|"Bearer JWT"| API
  P --> IMG
  API -->|"public keys"| BA
  BA --> DB
  API --> DB
  API --> SB
  API -->|"create and verify payments"| PAY
  PAY -->|"webhook, callbacks, IPN"| API
  API --> AI
```

Better Auth also connects to Google for Google sign-in.

| Next.js application | Express API |
| --- | --- |
| Renders pages and handles interaction | Holds every business rule |
| Hosts Better Auth: sign-up, sign-in, sessions, token signing | Verifies tokens, roles and ownership |
| Uploads images to ImgBB with a server-only key | Reads and writes all marketplace data |
| Adds the user's JWT to API calls, so the browser never handles it | Talks to the payment gateways, private storage and Gemini |

**Decisions behind this design**

- **Two services instead of one Next.js app.** Business rules live in one place that can be deployed, tested and used by another client independently. The cost is a second deployment and tokens between the two.
- **The browser does not call Express.** Server Components and Server Actions do. Tokens stay out of client-side JavaScript, and the API address is not part of the bundle.
- **Both services share one MongoDB database.** Better Auth owns accounts and sessions. Express reads the current role and blocked status from the same `user` collection, so a change made by an admin applies to the next request.

## Engineering Highlights

### Server-first rendering

**Problem:** Dashboards and catalogue pages are mostly data, and shipping them as client code adds JavaScript and loading states.
**Implementation:** Pages and layouts are Server Components that fetch their own data. Only interactive parts such as filters, dialogs, forms and charts are Client Components.
**Benefit:** Data is fetched next to where it is used, secrets stay on the server, and each client file has one small job.
**Source:** [`products/page.tsx`](app/%28website%29/products/page.tsx), [`filter-bar.tsx`](app/%28website%29/products/_components/filter-bar.tsx)

### The URL as the source of truth

**Problem:** Filters kept in component state are lost on refresh and cannot be shared.
**Implementation:** Search, filters, sorting, tabs and page number live in the query string. The page reads `searchParams`, and the API filters, sorts and pages in MongoDB.
**Benefit:** Refresh, Back and shared links work without a state library, and only one page of results is sent.
**Source:** [`_lib/explore.ts`](app/%28website%29/products/_lib/explore.ts), [`list-params.ts`](app/%28dashboard%29/dashboard/_lib/list-params.ts)

### One path to the API

**Problem:** Every protected call needs a fresh token and the same error handling.
**Implementation:** `apiFetch` gets a 15-minute JWT for the current session and sends it as a Bearer token. `publicFetch` never sends one. Server Actions return either data or `{ error }`, never an exception.
**Benefit:** No component touches a token, and an API failure becomes a message instead of a crash.
**Source:** [`api-fetch.ts`](lib/helpers/api-fetch.ts), [`lib/actions`](lib/actions)

### Uploads that skip the web server

**Problem:** Product files can be 50 MB, which is too large for a Server Action or a serverless function.
**Implementation:** The API issues a one-time signed upload token for one private path. The browser uploads directly to Supabase, and the API then checks the stored file's real size and signature bytes.
**Benefit:** Large files never pass through the web server, and a renamed file is refused.
**Source:** [`product-form.tsx`](app/%28dashboard%29/dashboard/seller/products/_components/product-form/product-form.tsx), [`supabase-client.ts`](lib/supabase-client.ts)

### Downloads without a shareable link

**Problem:** A signed storage URL can be forwarded to anyone while it is valid.
**Implementation:** The download route adds the user's token and passes the response of the API through. The API checks the purchase each time and streams the file itself.
**Benefit:** The storage path and the signed URL never leave the servers.
**Source:** [`api/downloads/[productId]/route.ts`](app/api/downloads/%5BproductId%5D/route.ts)

### AI that cannot invent products

**Problem:** A language model can make up products and prices, and a free quota runs out.
**Implementation:** The model only asks for a catalogue search and selects from the ids that the API found. Names and prices come from MongoDB. The visitor's own words stay in `sessionStorage`, never in the URL.
**Benefit:** Every suggestion is a product that can be bought, and the search still works when the AI does not.
**Source:** [`use-ai-search.ts`](hooks/use-ai-search.ts), [`lib/ai-search.ts`](lib/ai-search.ts), [`lib/actions/ai.ts`](lib/actions/ai.ts)

### One set of design tokens for two themes

**Problem:** Separate dark styles in each component drift apart.
**Implementation:** Components use semantic tokens such as `bg-card` and `text-foreground`, and the values change with the theme in one file. The theme class is set before the first paint.
**Benefit:** A new screen supports both themes without a second set of styles.
**Source:** [`globals.css`](app/globals.css), [`theme-provider.tsx`](components/theme-provider.tsx)

### Honest page states

**Problem:** Real pages are often loading, empty or failing.
**Implementation:** Data-heavy routes have skeletons that match their layout, and every list has an empty state. Each dashboard has an error boundary, and the Not Found, Error and Unauthorized pages share one design.
**Benefit:** Users always see what happened and what to do next.
**Source:** [`status-page.tsx`](components/shared/status-page.tsx), [`list-skeleton.tsx`](app/%28dashboard%29/dashboard/_components/list-skeleton.tsx), [`load-error.tsx`](app/%28dashboard%29/dashboard/_components/load-error.tsx)

## Authentication and Authorization

```mermaid
sequenceDiagram
  autonumber
  actor U as User
  participant N as Next.js and Better Auth
  participant D as MongoDB
  participant E as Express API

  U->>N: Sign in with email or Google
  N->>D: Check the account and that it is not blocked
  N->>D: Create the session
  N-->>U: Set the session cookie
  U->>N: Open a protected page
  N->>D: Read the session and the role
  N->>N: Sign a JWT that lasts 15 minutes
  N->>E: Request with Authorization Bearer JWT
  E->>N: Get public keys from /api/auth/jwks (cached)
  E->>E: Verify signature, expiry, issuer and audience
  E->>D: Load the current user, role and blocked status
  E-->>N: Data, or 401 / 403
  N-->>U: Rendered page
```

1. **Registration and sign-in.** Better Auth handles email and password as well as Google, and stores accounts and sessions in MongoDB through its adapter. Password rules are checked again on the server.
2. **Default role.** Every new account is a `buyer`. `role` and `banned` are declared with `input: false`, so no request can set them.
3. **Session.** The browser holds only the session cookie. Sessions last for Better Auth's default lifetime, because the project does not override it.
4. **Protected pages.** There is no proxy or middleware file. Each role's dashboard layout calls [`requireRole`](app/%28dashboard%29/dashboard/_lib/require-role.ts), which sends guests to login (and back again), and other roles to `/unauthorized`.
5. **API token.** For each API call the server creates a JWT with a 15-minute lifetime. Issuer and audience are the website's own address.
6. **Verification in Express.** The API verifies the signature with the public keys from `/api/auth/jwks`, then loads the user from MongoDB. The role in the database decides, not the one in the token.
7. **Expiry and sign-out.** An expired token is simply replaced on the next call while the session is valid. Signing out ends the session. Blocking an account deletes its sessions, and the API refuses its remaining tokens.

| | Better Auth session | JWT |
| --- | --- | --- |
| Purpose | Keeps the user signed in to the website | Proves the user's identity to Express |
| Stored | In MongoDB, with a cookie in the browser | Not stored; created on the server for each call |
| Lifetime | Long, renewed by Better Auth | 15 minutes |
| Checked by | Next.js, against the database | Express, with the public key |

Source: [`lib/auth.ts`](lib/auth.ts), [`lib/auth-client.ts`](lib/auth-client.ts), [`lib/helpers/api-fetch.ts`](lib/helpers/api-fetch.ts)

## Payment and Purchase Workflow

```mermaid
sequenceDiagram
  autonumber
  actor B as Buyer
  participant W as Next.js
  participant A as Express API
  participant G as Stripe or SSLCommerz
  participant S as Private storage

  B->>W: Choose Buy Now, or Checkout in the cart
  W->>A: Ask for a quote with the product ids
  A-->>W: Prices read from the database
  B->>W: Choose a gateway and pay
  W->>A: Start the payment
  A->>A: Recalculate, save a pending order and payment
  A->>G: Create a hosted payment session
  G-->>A: Payment page URL
  A-->>W: Payment page URL
  W-->>B: Redirect to the gateway
  B->>G: Pay with test details
  G->>A: Webhook (Stripe) or callback and IPN (SSLCommerz)
  A->>G: Look up the real payment
  A->>A: Compare amount and ids, complete the order
  G-->>B: Return to the result page
  B->>W: Open /checkout/return
  W->>A: Ask for the payment status
  A-->>W: Verified result
  B->>W: Download
  W->>A: Request the file with the JWT
  A->>S: Open the file after the purchase check
  A-->>B: File stream through Next.js
```

| Frontend | Backend |
| --- | --- |
| Sends product ids and the total that the buyer saw | Reads prices again, and refuses the payment if the total has changed |
| Checks that the payment page belongs to the expected gateway before opening it | Creates the order, the payment and the gateway session |
| Shows the result: paid, pending, failed, cancelled, expired or in review | Decides the result, only from the gateway's own answer |
| Offers the download | Checks the purchase and streams the file |

Card details are typed only on the gateway's page and never enter PixelMart.

**Limits to know about**

- Only a Stripe test key and the SSLCommerz sandbox are accepted.
- Seller earnings are calculated and reported. There are no automatic payouts.
- There is no refund feature.

## Folder Structure

```text
web/
├── app/
│   ├── (website)/                 # Public pages with navbar and footer
│   │   ├── (home)/                # Homepage sections and data loading
│   │   ├── products/              # Explore page, and [id]/ product details
│   │   ├── sellers/[id]/          # Public seller page
│   │   ├── become-a-seller/       # Seller application and its status
│   │   ├── checkout/              # Checkout, and return/ for the payment result
│   │   ├── help/                  # Help Center
│   │   ├── about/ contact/ privacy/ terms/ unauthorized/
│   │   └── _components/           # Shared by the public pages
│   ├── (auth)/                    # login/ and register/
│   ├── (dashboard)/dashboard/
│   │   ├── buyer/ seller/ admin/  # One guarded layout per role
│   │   ├── _components/           # Shell, tables, filters, charts, profile
│   │   └── _lib/                  # Role guard, URL and status helpers
│   ├── api/                       # Better Auth, image upload, downloads
│   ├── globals.css                # Design tokens for both themes
│   └── layout.tsx                 # Fonts, theme and toasts
├── components/
│   ├── shared/                    # Navbar, footer, logo, motion, status pages
│   ├── product/                   # Product cards, stars, prices, download button
│   ├── icons/                     # Pixel icons for the dashboards
│   └── ui/                        # shadcn primitives
├── hooks/                         # Hooks shared by several routes
├── lib/
│   ├── actions/                   # Server Actions, one file per feature
│   ├── helpers/                   # API fetching and query strings
│   ├── types/                     # Types of the API responses
│   ├── data/                      # Navigation, help questions, file rules
│   ├── auth.ts                    # Better Auth server setup
│   └── auth-client.ts             # Better Auth browser client
├── public/
│   ├── assets/                    # Logo, backgrounds and artwork
│   ├── demo/                      # Sample artwork
│   └── preview/                   # Screenshots used in this README
├── next.config.ts
├── netlify.toml
└── package.json
```

**Colocation.** A component used by one page lives in that page's `_components/` folder. When a second route needs it, it moves up to the route group or to `components/`. Folders that start with `_` are private and never become URLs, so everything a page needs sits beside it and `components/` contains only code that is really shared.

## Routes

<details open>
<summary><strong>Public and authentication</strong></summary>

| Route | Description | Access |
| --- | --- | --- |
| `/` | Homepage | Everyone |
| `/products` | Explore, search and filter | Everyone |
| `/products/[id]` | Product details and reviews | Everyone |
| `/sellers/[id]` | Seller page | Everyone |
| `/become-a-seller` | Seller application form or its status | Everyone; only buyers can apply |
| `/help` | Help Center | Everyone |
| `/about`, `/contact`, `/privacy`, `/terms` | Information pages | Everyone |
| `/unauthorized` | Shown when a role may not open a page | Everyone |
| `/login`, `/register` | Sign in and sign up | Everyone |

</details>

<details>
<summary><strong>Protected</strong></summary>

| Route | Description | Access |
| --- | --- | --- |
| `/dashboard` | Opens the dashboard of the user's role | Signed in |
| `/checkout` | Order summary and payment | Buyer |
| `/checkout/return` | Payment result | Buyer |
| `/dashboard/buyer` | Overview | Buyer |
| `/dashboard/buyer/purchases` | Orders and downloads | Buyer |
| `/dashboard/buyer/cart` | Cart | Buyer |
| `/dashboard/buyer/reviews` | Own reviews | Buyer |
| `/dashboard/buyer/profile` | Profile | Buyer |
| `/dashboard/seller` | Overview and performance | Seller |
| `/dashboard/seller/products` | Product management | Seller |
| `/dashboard/seller/products/add` | New product | Seller |
| `/dashboard/seller/sales` | Sales report | Seller |
| `/dashboard/seller/earnings` | Earning statements | Seller |
| `/dashboard/seller/reviews` | Reviews of own products | Seller |
| `/dashboard/seller/profile` | Store profile | Seller |
| `/dashboard/admin` | Platform overview | Admin |
| `/dashboard/admin/users` | Users, roles and blocking | Admin |
| `/dashboard/admin/sellers` | Seller applications | Admin |
| `/dashboard/admin/products` | Product moderation | Admin |
| `/dashboard/admin/products/[id]` | Product review page | Admin |
| `/dashboard/admin/orders` | Order monitoring | Admin |
| `/dashboard/admin/payments` | Payment monitoring | Admin |
| `/dashboard/admin/reviews` | Review moderation | Admin |
| `/dashboard/admin/profile` | Profile | Admin |

</details>

<details>
<summary><strong>Route handlers</strong></summary>

| Route | Method | Description | Access |
| --- | --- | --- | --- |
| `/api/auth/*` | GET, POST | Better Auth, including `/api/auth/jwks` | Public |
| `/api/upload-image` | POST | Profile photo upload during registration (JPG, PNG or WebP, up to 5 MB) | Public, because no account exists yet |
| `/api/downloads/[productId]` | GET | Passes a purchased file from the API to the browser | Checked by the API |

The REST endpoints of the marketplace are documented in the [backend repository](https://github.com/imamrakib354/PixelMart-Server).

</details>

## Local Development

### 1. Prerequisites

- **[Git](https://git-scm.com)**
- **[Node.js](https://nodejs.org) 22 or newer**, with npm. Next.js needs at least 20.9 and the Supabase client needs 22. The deployments use Node.js 24.
- **A MongoDB database.** A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster is the simplest choice. The API uses transactions, so a local MongoDB must run as a replica set; a standalone server is not enough.

| Service | Needed for | Without it |
| --- | --- | --- |
| [Supabase](https://supabase.com) | Product files | The API does not start without values, and sellers cannot publish |
| [Google Gemini](https://ai.google.dev) | AI search and Help Center | The API does not start without values; with placeholders, search uses its fallback |
| [ImgBB](https://api.imgbb.com) | Product images and profile photos | Image uploads fail |
| [Google Cloud](https://console.cloud.google.com) OAuth client | Google sign-in | Email sign-in still works |
| [Stripe](https://stripe.com) test mode, [SSLCommerz](https://developer.sslcommerz.com) sandbox | Checkout | Browsing works, payments do not start |

### 2. Clone both repositories

```bash
mkdir PixelMart
cd PixelMart
git clone https://github.com/imamrakib354/PixelMart-Client.git web
git clone https://github.com/imamrakib354/PixelMart-Server.git api
```

### 3. Install the dependencies

These commands work in PowerShell, macOS and Linux.

```bash
cd api
npm ci
cd ../web
npm ci
```

### 4. Configure the environment

- `api/.env`: copy `api/.env.example` and follow the [backend README](https://github.com/imamrakib354/PixelMart-Server#readme).
- `web/.env.local`: create the file from the [template below](#environment-variables).

Three values connect the two applications:

| Value | Must match |
| --- | --- |
| `MONGODB_URI` | The same database in both files |
| `BETTER_AUTH_URL` | `http://localhost:3000` in both files |
| `API_BASE_URL` (web) | The address where the API runs, `http://localhost:5000` |

### 5. Start both applications

Terminal 1, the API:

```bash
cd PixelMart/api
npm run dev
```

Terminal 2, the website:

```bash
cd PixelMart/web
npm run dev
```

### 6. Check that everything works

| Open | Expected |
| --- | --- |
| <http://localhost:5000> | `PixelMart API is running` |
| <http://localhost:5000/api/v1/categories> | Eight categories as JSON |
| <http://localhost:3000/api/auth/jwks> | A JSON object with a `keys` list |
| <http://localhost:3000> | The homepage |

### 7. Fill an empty database

On its first start the API creates the database indexes and the eight categories. There is no seed command for users or products, so create them through the application:

1. **Register** at `/register`. The new account is a buyer. Passwords need at least 6 characters, with an uppercase and a lowercase letter.
2. **Make yourself an admin.** The first admin is set by hand. In Atlas or MongoDB Compass, open the `user` collection of `PixelMart_DB` and change `role` to `admin` on your account, or run this in `mongosh`:

   ```js
   use PixelMart_DB
   db.user.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
   ```

3. **Create a seller.** Register a second account, send the form at `/become-a-seller`, and approve it as the admin under **Seller Applications**.
4. **Publish a product.** Add one as the seller and approve it as the admin under **Product Management**. It now appears on the website.

Use a separate browser or a private window for each account.

## Environment Variables

Put these in `web/.env.local`. Next.js also reads `.env`; Git ignores both. Restart `npm run dev` after a change.

| Variable | Required | Visibility | Purpose | Example |
| --- | --- | --- | --- | --- |
| `BETTER_AUTH_URL` | Yes | Server | Address of this website. Also the JWT issuer and audience | `http://localhost:3000` |
| `BETTER_AUTH_SECRET` | Yes | Server, secret | Encrypts and signs authentication data | 32 or more random characters |
| `MONGODB_URI` | Yes | Server, secret | The database shared with the API | `mongodb+srv://<user>:<password>@<cluster>/` |
| `API_BASE_URL` | In production | Server | Address of the Express API, without `/api/v1` (default `http://localhost:5000`) | `http://localhost:5000` |
| `GOOGLE_CLIENT_ID` | For Google sign-in | Server | OAuth client id | `<id>.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | For Google sign-in | Server, secret | OAuth client secret | `<client-secret>` |
| `IMGBB_API_KEY` | For image uploads | Server, secret | ImgBB upload key | `<imgbb-key>` |
| `NEXT_PUBLIC_SUPABASE_URL` | For product uploads | **Browser** | Supabase project address | `https://<project-ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | For product uploads | **Browser** | Publishable key; safe to expose | `<publishable-key>` |

> [!WARNING]
> Everything that starts with `NEXT_PUBLIC_` is included in the JavaScript sent to visitors. Never put a Supabase secret key, or any other secret, in such a variable.

```dotenv
# This website, without a slash at the end
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=replace-with-a-long-random-value

# The same connection string as the API
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/

# The Express API, without /api/v1
API_BASE_URL=http://localhost:5000

# Google sign-in (optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Image uploads
IMGBB_API_KEY=

# Product file uploads (public by design)
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

<details>
<summary><strong>Where to get each value</strong></summary>

- **`BETTER_AUTH_SECRET`:** generate one with

  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
  ```

- **`MONGODB_URI`:** Atlas → *Connect* → *Drivers*. Add a database user, and allow your IP address under *Network Access*. The database name `PixelMart_DB` is set in the code.
- **Google:** Cloud Console → *Credentials* → OAuth client of type *Web application*. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`.
- **`IMGBB_API_KEY`:** from [api.imgbb.com](https://api.imgbb.com) after signing in.
- **Supabase:** *Project Settings* → *API Keys*. Also create a **private** bucket named `pixelmart-products`; this name is fixed in the frontend.

</details>

**Local and deployed values.** The deployed site uses its own public address in `BETTER_AUTH_URL` and the public API address in `API_BASE_URL`. If two environments share one database, `BETTER_AUTH_SECRET` must be the same in both, because the token signing keys in that database are encrypted with it.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check without output |
| `npm run format` | Format all `.ts` and `.tsx` files with Prettier |

## Deployment

The website and the API are two separate [Netlify](https://www.netlify.com) projects, each connected to its own GitHub repository. A push to `main` deploys that project only.

1. **Deploy the API first**, following the [backend README](https://github.com/imamrakib354/PixelMart-Server#readme). The website needs its address.
2. **Import this repository** in Netlify. [`netlify.toml`](netlify.toml) already sets the build command (`npm run build`), the publish folder and Node.js 24. Netlify adds its Next.js runtime by itself.
3. **Add the environment variables** from the table above. Set `BETTER_AUTH_URL` to the public address of the website and `API_BASE_URL` to the public address of the API, both without a slash at the end.
4. **Use the same website address in the API project** for `BETTER_AUTH_URL` and `CLIENT_HOST_URL`. The API uses it for CORS, token verification and the return page after payment.
5. **Update the Google OAuth client:** add the website as an authorized origin, and `<website>/api/auth/callback/google` as a redirect URI.
6. **Deploy again** after changing variables. They apply only to new deployments.

**Verify the deployment:** the homepage shows products, `<website>/api/auth/jwks` returns JSON, sign-in opens the right dashboard, and a test payment ends on the result page.

## Troubleshooting

| Problem | Likely cause and solution |
| --- | --- |
| Sign-in fails with a server error | The database cannot be reached. Check `MONGODB_URI`, the database user, and *Network Access* in Atlas |
| Nobody can sign in, or `/api/auth/*` returns 404 | `BETTER_AUTH_URL` must be only the origin, such as `http://localhost:3000`, without a path or a final slash |
| `redirect_uri_mismatch` from Google | Add exactly `<website>/api/auth/callback/google` to the OAuth client |
| Signed in, but the dashboards say "Invalid or expired token" | `BETTER_AUTH_URL` differs between the two applications, or the API cannot open `<website>/api/auth/jwks` |
| Token errors after changing `BETTER_AUTH_SECRET` | The keys in the `jwks` collection were encrypted with the old secret. Restore it |
| "Could not reach the server" | The API is not running, or `API_BASE_URL` is wrong. Do not add `/api/v1` |
| CORS error in the browser | Only happens when the API is called directly from a browser. The API allows the single origin in its own `BETTER_AUTH_URL` |
| "Image upload is not configured" | `IMGBB_API_KEY` is missing |
| Images are refused | Use JPG, PNG or WebP: up to 2 MB for a product image, 5 MB for a profile photo |
| The product file does not upload | Check the two `NEXT_PUBLIC_SUPABASE_*` values and that the bucket is named `pixelmart-products` |
| "Stripe test payments are not configured" | The API needs a key that starts with `sk_test_` |
| A payment stays pending | Use **Check again** on the result page. For automatic updates on localhost, set up webhook forwarding as described in the backend README |
| "PixelMart AI is busy right now", or an AI limit message | The Gemini quota is used up. Wait, or set `GEMINI_FALLBACK_MODEL` in the API |
| A changed variable has no effect | Restart the development server, or deploy again |

## Quality and Limitations

**Checks**

- `npm run typecheck` passes with TypeScript in strict mode.
- `npm run lint` currently reports two `react-hooks/set-state-in-effect` errors, in `components/ui/carousel.tsx` and `hooks/use-mobile.ts`. Both files come from shadcn.
- There are no automated tests yet. Changes are verified by hand.

**Manual check after a change**

1. Search and filter on `/products`, then refresh and go back. The results should stay the same.
2. Open another role's dashboard. You should see the Unauthorized page.
3. Add a product to the cart, pay with a gateway test card, and download the file.
4. Edit a product as a seller. It should return to *pending*.
5. Repeat important pages in both themes and at phone width.

**Known limitations**

- Payments are test-only, seller payouts are not automatic, and there are no refunds.
- Roles are exclusive, so a buyer who becomes a seller can no longer open the buyer dashboard or earlier downloads with that account.
- There is no password reset and no email notification.
- The homepage shows clearly labelled sample reviews until the first real review is published.
- The site depends on MongoDB Atlas, Supabase, ImgBB, Gemini and the payment gateways. If the API is offline, pages load without their data.

**Possible next steps:** automated end-to-end tests for the purchase flow, password reset by email, and a wishlist.

## Author

**Imam Hossain**, full-stack developer

[GitHub](https://github.com/imamrakib354) · [LinkedIn](https://www.linkedin.com/in/imam-hossain-rakib/) · [Portfolio](https://imamhossainportfolio.vercel.app/) · [rakibimam50@gmail.com](mailto:rakibimam50@gmail.com)
