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

Current map: see `docs/architecture/PROJECT_STRUCTURE.md` §3.1.
