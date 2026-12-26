# Portl Web Build Plan

Ordered plan to build the web app (`apps/web`) from the existing mobile app (`apps/mobile`), API (`apps/api`), and shared packages (`@repo/schema`, `@repo/api-client`, `@repo/operations`).

Follow [rules.md](./rules.md) for every task.

---

## Phase 0 — Foundation (mostly done)

- [x] Next.js app scaffold, Tailwind v4, shadcn (base-nova) setup
- [x] Portl theme tokens and fonts (Inter / Outfit) in `app/globals.css` + `app/layout.tsx`
- [x] Landing page with reusable landing components and centralized copy (`content/landing.ts`)
- [x] Rules documented in `docs/rules.md`
- [x] Move landing page into a `(marketing)` route group

---

## Phase 1 — Shared Package & Provider Setup

Do this before any authenticated screen.

- [x] 1. Add workspace dependencies to `apps/web/package.json`:
   - `@repo/schema`, `@repo/api-client`, `@repo/operations`, `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `sonner` (already present)
- [x] 2. Update `apps/web/next.config.ts`:
   - add `transpilePackages: ["@repo/operations", "@repo/api-client", "@repo/schema"]`
- [x] 3. Add `NEXT_PUBLIC_API_URL` env via `.env.local` (the shared axios client already reads it).
- [x] 4. Shared providers (client component):
   - `QueryClientProvider` (TanStack Query)
   - `TooltipProvider` (already installed)
   - `Toaster` (sonner)
   - Auth context wrapper: store tokens (`localStorage`/cookies), wire `setAccessToken`, `setRefreshToken`, `setOnTokenRefresh`, `setOnAuthError`, `setOnApiError`.
   - `AccessControlProvider` from `@repo/operations`.
- [x] 5. Shared data helpers:
   - Auth guard for protected layouts, role/ACL hook wrapper; query keys come from `@repo/api-client` query factories.
   - Server-side fetch utilities only if a route needs SSR data; otherwise use shared operations hooks.

**Done when:** logged-in session state, token refresh, ACL checks, and toasts work across a protected placeholder route.

---

## Phase 2 — Authentication & Onboarding

Port mobile screens in this order:

- [x] 1. `login` → `/login`
- [x] 2. `register` → `/register`
- [x] 3. `verify` → `/verify`
- [x] 4. `forgot-password` → `/forgot-password`
- [x] 5. `reset-password` → `/reset-password`
- [x] 6. `setup-society` → `/onboarding/setup-society`

Notes:
- Reuse zod schemas from `@repo/schema/auth`.
- Auth pages are client components; keep layout/metadata as Server Components.
- Redirect already-authenticated users away from auth routes and unauthenticated users to `/login`.
- After login, route by role/ACL: admin → dashboard, guard → guard home, resident → resident home.

**Done when:** full signup/login/verify/reset/society-setup flow works and sessions persist across reloads.

---

## Phase 3 — App Shell & Navigation

Build the desktop-equivalent of mobile `(app)/_layout.tsx`:

1. Responsive app shell:
   - Sidebar navigation on desktop, sheet/drawer navigation on mobile.
   - Top bar with notifications bell, profile menu, and role indicator.
2. ACL-driven navigation using `useAccessControl` and `AclResource`:
   - Society, Towers, Residents, Guards, Visitors, Amenities, Notices, Socials, Helpdesk, Complaints, Polls.
   - Hide/disable items the role cannot view.
3. Role-based dashboard (`/dashboard`):
   - Welcome header with resident tower/flat context.
   - Service grid filtered by ACL.
   - Quick actions (Invite guest / View passes for residents; Scan pass for guards; My bookings).
   - Recent notices list.
4. Shared UI building blocks before module screens:
   - Page header, empty state, error state, loading skeleton, confirmation dialog.
   - Form field wrappers around shadcn inputs.
   - Data table pattern (install needed shadcn primitives via CLI).

**Done when:** every role lands on a working shell with only its permitted nav visible.

---

## Phase 4 — Core Modules (in dependency order)

Build one module fully (list → detail → create/edit → actions → permissions → loading/empty/error states) before starting the next.

### 4.1 Society
- Mobile screens: `society/index`, `society/edit`
- Web routes: `/society`, `/society/edit`
- First module because towers/flats/residents depend on society context.

### 4.2 Towers & Flats
- Mobile screens: `towers/*`, `towers/[id]/flats/*`
- Web routes: `/towers`, `/towers/create`, `/towers/[id]`, `/towers/[id]/edit`,
  `/towers/[id]/flats/create`, `/towers/[id]/flats/[flatId]`, `/towers/[id]/flats/[flatId]/edit`

### 4.3 Residents
- Mobile screens: `residents/*` (multi-step create, OTP verification, edit, detail)
- Web routes: `/residents`, `/residents/create`, `/residents/[id]`, `/residents/[id]/edit`
- Reuse family member and vehicle flows from resident detail once formed.

### 4.4 Guards
- Mobile screens: `guards/*` (multi-step create/edit, detail)
- Web routes: `/guards`, `/guards/create`, `/guards/[id]`, `/guards/[id]/edit`

### 4.5 Visitors (core workflow)
- Mobile screens: `visitors/index`, `visitors/create`, `visitors/[id]/approval`, `visitors/[id]/pass`, `visitors/scan`, `visitors/logs`
- Web routes: `/visitors`, `/visitors/create`, `/visitors/[id]`, `/visitors/[id]/pass`, `/visitors/scan`, `/visitors/logs`
- Adaptations:
  - Approval screen uses live refetch/polling so residents respond quickly.
  - QR pass uses a web QR component; scanner uses camera access with manual code fallback.
  - Logs view uses the data-table pattern with status filters.

### 4.6 Notices
- Mobile screens: `notices/*` (list, create, edit, detail, tower targeting)
- Web routes: `/notices`, `/notices/create`, `/notices/[id]`, `/notices/[id]/edit`

### 4.7 Polls
- Mobile screens: `polls/*` (list, create, detail, results)
- Web routes: `/polls`, `/polls/create`, `/polls/[id]`

### 4.8 Amenities & Bookings
- Mobile screens: `amenities/*`, `amenities/bookings/*`
- Web routes: `/amenities`, `/amenities/create`, `/amenities/[id]`, `/amenities/[id]/edit`,
  `/amenities/[id]/book`, `/amenities/[id]/confirm`, `/amenities/bookings`, `/amenities/bookings/[id]`

### 4.9 Helpdesk
- Mobile screens: `helpdesk/*` (tickets + contact tabs, create, detail)
- Web routes: `/helpdesk`, `/helpdesk/create`, `/helpdesk/[id]`

### 4.10 Complaints
- Mobile screens: `complaints/*` (list, create, detail, timeline, admin actions)
- Web routes: `/complaints`, `/complaints/create`, `/complaints/[id]`

### 4.11 Socials
- Mobile screens: `socials/*` (feed, new post, post detail/comments, filters)
- Web routes: `/socials`, `/socials/new`, `/socials/[id]`

### 4.12 Notifications
- Mobile screen: `notifications`
- Web route: `/notifications` (list, mark read, link to source)
- Browser push notifications are optional and come after in-app notifications.

---

## Phase 5 — Profile & Account

- `/profile` (overview, edit)
- `/profile/edit`
- `/profile/family`, `/profile/family/add`, `/profile/family/[id]/edit`
- `/profile/vehicles`, `/profile/vehicles/add`, `/profile/vehicles/[id]/edit`
- `/profile/passes`
- `/profile/stats`
- `/profile/settings`
- `/profile/support`
- `/profile/about`

---

## Phase 6 — Polish & Parity Audit

- Responsive pass at mobile, tablet, and desktop widths.
- Accessibility: keyboard navigation, focus rings, labels, dialogs.
- Loading/empty/error states for every route.
- Permission checks verified against ACL for admin, guard, resident, super admin.
- Compare every mobile route against web route (including `dist/` export route list as reference).
- Run `pnpm lint`, `pnpm build`, and TypeScript checks (`check-types` if added).
- Verify canonical Tailwind classes and other rules from `docs/rules.md`.

---

## Screen Adaptation Rules (mobile → web)

| Mobile pattern | Web equivalent |
|---|---|
| Bottom tabs | Sidebar + mobile sheet/drawer |
| Stack screens | Dedicated routes with breadcrumbs/back link |
| Cards list | Data table (admin) or responsive card grid (resident-facing) |
| Modal/sheet forms | Dialog or dedicated route |
| Multi-step forms | Stepper within a page |
| Pull-to-refresh | Query refetch + skeleton loading |
| Expo push notifications | In-app notification centre first |
| Secure store tokens | localStorage/cookies with refresh interceptor |
| QR scan | Camera scanner + manual code fallback |
| Pull data with `@repo/operations` | Same hooks inside client components |

---

## Module Completion Checklist

Every module is done only when:

- List, detail, create, edit, and action flows match mobile.
- Every mutation uses `@repo/operations` + `@repo/schema` validation.
- ACL permissions hide/disable unavailable actions.
- Loading, empty, and error states exist (no blank screens).
- Layout is responsive and uses reusable components from `components/` or `components/ui/`.
- Copy and colours use semantic tokens/content files per `docs/rules.md`.
- `pnpm lint` and `pnpm build` pass.
