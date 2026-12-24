<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Frontend folder convention: route colocation

`web/` has no `src/` folder: code lives in `app/`, `components/`, `lib/`, `hooks/` and `public/`. The `@/` alias maps to `web/`.

**Rule of thumb: put a file as close as possible to the only place that uses it, and promote it when a second place needs it.**

| Used by | Location |
|---|---|
| One route (a `page.tsx`) | `<route>/_components/` next to that page, e.g. `app/(auth)/login/_components/login-form.tsx` |
| Several routes in one route group | `app/(group)/_components/`, e.g. `app/(auth)/_components/` (auth card, fields, Google button) |
| The homepage | `app/(website)/(home)/_components/`. The homepage sits in its own `(home)` route group (same as MentorLagbe) so its sections are not mistaken for `(website)`-wide components; the URL is still `/` |
| Two or more route groups, the shell, or any page | `components/<domain>/`: `components/shared/` (Navbar, Footer, SearchField, motion primitives, providers), `components/product/` (ProductCard and its parts), `components/ui/` (shadcn primitives only) |

Route-specific non-component code follows the same idea, in private folders beside the page:
- `_hooks/` for hooks, `_lib/` for utilities, data access and types used only by that route (for example `app/(website)/(home)/_lib/home.ts`). Keep cross-route code in `hooks/` and `lib/` (`lib/types`, `lib/data`, `lib/format.ts`, `lib/motion.ts`).
- Folders starting with `_` are private: Next.js never routes them. Do not add `page.tsx` or `route.ts` inside them.

Conventions:
- Import colocated files with relative paths (`./_components/x`, `../_components/x`); import global code with `@/`. Never import from another route's `_components/`: if a second route needs it, move it up to the common group's `_components/` or to `components/`.
- Pages and layouts stay Server Components. Isolate motion, state and event handlers in small `"use client"` files (for example `hero-motion.tsx`, `password-field.tsx`).
- No duplicated components and no barrel files (`index.ts`). One component per file, kebab-case file names, named exports.
- When moving files, keep URLs, route groups and layouts unchanged, update every import, and remove folders left empty. Run `npm run lint`, `npm run typecheck` and `npm run build` afterwards.

Current map: see `docs/architecture/PROJECT_STRUCTURE.md` §3.1 (updated 2026-12-21).

## Stack, commands and state (as built)

- Next.js 16.5.1 (App Router), React 19, TypeScript strict, Tailwind CSS 4, shadcn on `@base-ui/react` (`components/ui`, light mode only), `motion` (strict `LazyMotion`: use `m.*` inside `MotionProvider`, tokens in `lib/motion.ts`), `react-toastify` for all toasts, Better Auth + MongoDB adapter, `@supabase/supabase-js` (browser product-file upload only). Commands: `npm run dev`, `lint`, `typecheck`, `build`, `format`. No automated tests. Read `node_modules/next/dist/docs/` before writing Next.js code (see the generated block above).
- Env (never print values; `.env.example` currently lists only the Supabase placeholders): `MONGODB_URI`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, `IMGBB_API_KEY` (server only), `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, optional `API_BASE_URL` (default `http://localhost:5000`). Only the publishable Supabase key may reach the browser.
- Built: public shell + home (real featured, trending and creator data; sample reviews in `lib/data/demo/reviews.ts` show only while no review is published), `(auth)` login/register, `become-a-seller` (4 states), `(dashboard)/dashboard/{buyer,seller,admin}` shared layout; `profile` page per role with an update dialog (`lib/actions/profile.ts`; shared parts in `dashboard/_components/profile/`); the three overviews are `<role>/(overview)/page.tsx` (own route group, so its `loading.tsx` does not cover the other pages) with real data from `lib/actions/dashboard.ts`, shared chart and tile components in `dashboard/_components/overview` (Recharts; chart colours are the `--series-*` tokens in `globals.css`), `?months=` and `?productId=` in the URL, and downloads through `app/api/downloads/[productId]/route.ts`; also admin `users`, `sellers` and `products` (+ `products/[id]` details) (real data from `lib/actions/admin.ts`; the URL query string is the source of truth for search, filters, tabs and page; client components keep only the selected row id and dialog state and call `router.refresh()` after a change), and `seller/products/add` (full flow). `buyer/purchases`, `seller/sales`, `seller/earnings`, `admin/orders` and `admin/payments` use real data (`lib/actions/orders.ts`): the server `page.tsx` reads `searchParams`; `dashboard/_components/filter-bar` turns search and selects into URL changes; `dashboard/_lib/{list-params,use-details,order-status,order-activity}` hold URL helpers, the opened row and status labels (order: pending/completed/failed/cancelled/review; payment: pending/paid/failed/cancelled/expired/review). `seller/products`, `seller/reviews`, `buyer/reviews`, `admin/reviews` and the review section of `/products/[id]` use real data in the same way (`lib/actions/reviews.ts`, `getMyProducts` in `lib/actions/product.ts`, types in `lib/types/reviewTypes.ts`): filters, sort, tab and page live in the URL and the API does the work; after a change the client calls `router.refresh()` inside a transition. Long comments use `components/product/review-comment.tsx` (Read more), rating bars `components/product/rating-bars.tsx` (links), options and the form check `lib/reviews.ts`. Sellers cannot report reviews. My Products still has no edit, archive or delete. Shared dashboard pieces live in `dashboard/_components` and `Stars` is `components/product/stars.tsx`. `/products` (Explore Products) uses real data: `page.tsx` reads `searchParams` into `PublicProductsQuery` and `getPublicProducts` (publicFetch, `GET /products`) does all searching, filtering, sorting and paging; URL helpers live in `_lib/explore.ts` (`exploreHref` keeps other params and drops `page`); filter panels, the mobile drawer and sort are small client components using `useRouter`/`useSearchParams`; results sit in `<Suspense key={queryString}>` with a skeleton. `/products/[id]` (Product Details) loads one approved product (`getProductDetails`, `GET /products/:id`; other ids 404); the viewer state comes from the session and `getPurchaseDate` (`GET /orders/ownership/:productId`). Buy now links to `/checkout?ids=<id>` (guests through `/login?redirect=…`); the cart button only shows a toast; every download button is `components/product/download-button.tsx`. `getReviewEligibility` decides between the review form, the buyer's own review and the "removed by an admin" note. Home and Explore cards link to `/products/<id>`. Remote images: `next.config.ts` allows `i.ibb.co`; `skipImageOptimizer` (`lib/image.ts`) loads SVGs and other hosts unoptimized. `/checkout?ids=<id>,<id>` loads the order summary with `getQuote`; `checkout-form.tsx` calls `startPayment` (`lib/actions/payment.ts`), which checks the gateway origin, and then opens the hosted Stripe or SSLCommerz page. `/checkout/return?payment=<transactionId>` is the only result page (status from `POST /payments/status`; Check again; Cancel for an open Stripe payment). Card details never enter PixelMart (DEC-057, DEC-058). `/help` is the Help Center: questions in `lib/data/help.ts` (keep them true when a feature changes), topic in `?topic=`; own questions go to `askSupport` (`lib/actions/ai.ts`). `components/shared/search-field.tsx` is the only product search (homepage banner and Explore): it calls `getRecommendations`, saves the result with `lib/ai-search.ts` (sessionStorage) and opens `/products?ai=<id>` (`ai-results.tsx`); never put the visitor's text in a URL (`docs/AI_INTEGRATION.md`). Personal picks come from `getRecommended` (`lib/helpers/recommended.ts`): banner cards, `recommended-section.tsx` and `/products?for=you`. Placeholders: `/about`, `/contact`, `/privacy`, `/terms`. Sidebar links to unbuilt dashboard pages 404. See `docs/design/ROUTE_MAP.md` as-built note.

## Implementation rules

- **Auth:** server code uses `auth.api.getSession({ headers })`; client code uses `authClient` from `lib/auth-client.ts`. `role` (`buyer|seller|admin`, default `buyer`) is `input:false` and must never be sent or changed by the client. The dashboard role layouts call `_lib/require-role.ts` (redirect only; it also sends blocked users (`banned`) to login; real authorization is in Express). A blocked user cannot start a new session (`databaseHooks.session.create.before` in `lib/auth.ts`). Seller/admin roles are set manually in MongoDB for now.
- **Talking to Express:** only from server actions in `lib/actions/*.ts` (`"use server"`) through `lib/helpers/api-fetch.ts`: `apiFetch` gets a short-lived Better Auth JWT (`auth.api.getToken`) and sends `Authorization: Bearer <token>` to `<API_BASE_URL>/api/v1`; `publicFetch` is for public routes (no token). Never store the JWT in the browser. Actions return `{ error }` or data (`ActionResult`), never throw to the UI. Types live in `lib/types/*Types.ts`. Do not call Express with identity fields from the browser.
- **Forms:** plain `FormData` and an async `handleSubmit` with `event.preventDefault()`, try/catch/finally, one submitting state and toasts; no form library, no extra `useEffect`. Add Product (`seller/products/add`): validate → upload images one by one through `uploadProductImage` (ImgBB, ≤ 2 MB, signed-in only) → `getProductUploadUrl` → `supabase.storage.from("pixelmart-products").uploadToSignedUrl(...)` straight from the browser with the `contentType` returned by the API (the file never goes through a server action; ZIP, PDF, FIG, PSD or PPTX ≤ 50 MB, rules in `lib/data/product-file-types.ts`) → `createProduct` → success toast → redirect to `/dashboard/seller/products`. Server Action body limit is 3 MB (`next.config.ts`). Never submit the product if an upload fails.
- **Design:** Signal Market tokens (`brand-*` colours, ice-blue `#F4F8FA` dashboard background, white rounded cards). Follow the reference images in `docs/design/references/` and keep existing styling when adding behaviour. Dashboards: shared `DashboardShell`; the dark half of the theme toggle is disabled on purpose.
- **Dates and money:** money is integer paisa (BDT × 100); convert in the form. Display dates in Asia/Dhaka.
- Do not expose `IMGBB_API_KEY` or any secret; never show or store `storageKey`s in public UI.
- When you change behaviour, update `docs/project/PROJECT_STATUS.md` and the matching "As built" note.

