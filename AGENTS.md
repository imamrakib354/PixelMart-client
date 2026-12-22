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
- Built: public shell + home (demo data in `lib/data/demo`), `(auth)` login/register, `become-a-seller` (4 states), `(dashboard)/dashboard/{buyer,seller,admin}` shared layout with blank pages except admin `users`, `sellers` and `products` (+ `products/[id]` details) (real data from `lib/actions/admin.ts`; the URL query string is the source of truth for search, filters, tabs and page; client components keep only the selected row id and dialog state and call `router.refresh()` after a change), and `seller/products/add` (full flow). `seller/products`, `seller/sales`, `seller/earnings` and `seller/reviews` are designs with demo data from `seller/_lib/seller-demo.ts` (server pages; filters, tabs, search and pagination are inert; small client files hold the row menu and dialogs, the selected statement and the selected review). Shared dashboard pieces live in `dashboard/_components` (`dashboard-styles`, `status-pill`, `dashboard-page-title`, `table-pagination`, `confirm-dialog`) and `dashboard/_lib/product-status.ts`; `Stars` is `components/product/stars.tsx`. `buyer/purchases`, `buyer/reviews`, `admin/orders`, `admin/payments` and `admin/reviews` are also designs with demo data from `dashboard/_lib/{demo-catalog,demo-orders,demo-reviews,order-status}.ts` (search, filters, sort and pagination are inert; the purchases and orders rows, the payments tabs and details sheet, the buyer review form and the admin review tabs and remove panel react); orders show Completed/Processing/Cancelled and payments Paid/Pending/Failed (PROJECT_STATUS §4.7). `/products` (Explore Products) uses real data: `page.tsx` reads `searchParams` into `PublicProductsQuery` and `getPublicProducts` (publicFetch, `GET /products`) does all searching, filtering, sorting and paging; URL helpers live in `_lib/explore.ts` (`exploreHref` keeps other params and drops `page`); filter panels, the mobile drawer and sort are small client components using `useRouter`/`useSearchParams`; results sit in `<Suspense key={queryString}>` with a skeleton. `/products/[id]` (Product Details) loads one approved product (`getProductDetails`, `GET /products/:id`; other ids 404, old demo ids `p-…` redirect to `/products`); the viewer state comes from the session and `getPurchaseDate` (`GET /orders/ownership/:productId`). Buy now links to `/checkout?ids=<id>` (guests through `/login?redirect=…`); cart, download and review actions only show a toast, and the review list is empty until reviews exist. Home and Explore cards link to `/products/<id>`. Remote images: `next.config.ts` allows `i.ibb.co`; `skipImageOptimizer` (`lib/image.ts`) loads SVGs and other hosts unoptimized. `/checkout?ids=<id>,<id>` loads the order summary with `getQuote`; `checkout-form.tsx` calls `startPayment` (`lib/actions/payment.ts`), which checks the gateway origin, and then opens the hosted Stripe or SSLCommerz page. `/checkout/return?payment=<transactionId>` is the only result page (status from `POST /payments/status`; Check again; Cancel for an open Stripe payment). Card details never enter PixelMart (DEC-057, DEC-058). Placeholders: `/about`, `/contact`, `/privacy`, `/terms`. Sidebar links to unbuilt dashboard pages 404. See `docs/design/ROUTE_MAP.md` as-built note.

## Implementation rules

- **Auth:** server code uses `auth.api.getSession({ headers })`; client code uses `authClient` from `lib/auth-client.ts`. `role` (`buyer|seller|admin`, default `buyer`) is `input:false` and must never be sent or changed by the client. The dashboard role layouts call `_lib/require-role.ts` (redirect only; it also sends blocked users (`banned`) to login; real authorization is in Express). A blocked user cannot start a new session (`databaseHooks.session.create.before` in `lib/auth.ts`). Seller/admin roles are set manually in MongoDB for now.
- **Talking to Express:** only from server actions in `lib/actions/*.ts` (`"use server"`) through `lib/helpers/api-fetch.ts`: `apiFetch` gets a short-lived Better Auth JWT (`auth.api.getToken`) and sends `Authorization: Bearer <token>` to `<API_BASE_URL>/api/v1`; `publicFetch` is for public routes (no token). Never store the JWT in the browser. Actions return `{ error }` or data (`ActionResult`), never throw to the UI. Types live in `lib/types/*Types.ts`. Do not call Express with identity fields from the browser.
- **Forms:** plain `FormData` and an async `handleSubmit` with `event.preventDefault()`, try/catch/finally, one submitting state and toasts; no form library, no extra `useEffect`. Add Product (`seller/products/add`): validate → upload images one by one through `uploadProductImage` (ImgBB, ≤ 2 MB, signed-in only) → `getProductUploadUrl` → `supabase.storage.from("pixelmart-products").uploadToSignedUrl(...)` straight from the browser with the `contentType` returned by the API (the file never goes through a server action; ZIP, PDF, FIG, PSD or PPTX ≤ 50 MB, rules in `lib/data/product-file-types.ts`) → `createProduct` → success toast → redirect to `/dashboard/seller/products` (design page with demo data). Server Action body limit is 3 MB (`next.config.ts`). Never submit the product if an upload fails.
- **Design:** Signal Market tokens (`brand-*` colours, ice-blue `#F4F8FA` dashboard background, white rounded cards). Follow the reference images in `docs/design/references/` and keep existing styling when adding behaviour. Dashboards: shared `DashboardShell`; the dark half of the theme toggle is disabled on purpose.
- **Dates and money:** money is integer paisa (BDT × 100); convert in the form. Display dates in Asia/Dhaka.
- Do not expose `IMGBB_API_KEY` or any secret; never show or store `storageKey`s in public UI.
- When you change behaviour, update `docs/project/PROJECT_STATUS.md` and the matching "As built" note.

