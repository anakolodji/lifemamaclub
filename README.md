# Life Mama Club — site

Marketing site for the Life Mama Club, built with Next.js (App Router) and Tailwind CSS.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint + Prettier check
npm run format     # apply Prettier (also sorts Tailwind classes)
npm run typecheck
```

## Form submissions

Both forms send to the Life Mama backend, the Convex deployment shared with the ambassador Hub
and the Manage CRM, through the server actions in `src/app/actions.ts`:

- `/candidatura` (membership application) becomes a **lead** (source "Candidatura · Life Mama
  Club"), listed in Manage under **Leads**.
- `/candidatura-empresas` (brand application) becomes a **partner awaiting approval**, listed in
  Manage under **Parceiras → Life Mama Club**.

Set these server-only variables in `.env.local` and in the hosting environment. They are read on
the server and never reach the browser:

```dotenv
CONVEX_URL=https://<deployment>.convex.cloud
CLUB_FORMS_KEY=   # same value as the deployment's CLUB_FORMS_KEY (npx convex env get CLUB_FORMS_KEY)
```

While either is missing, or the key doesn't match, the forms show a "not configured" message and
send nothing. Each form also has a hidden field: submissions that fill it are dropped as spam. See
`life-mama-hub/docs/shared-backend.md` ("Life Mama Club website submissions") for the backend side.

## Routes

| Route                      | Page                                    |
| -------------------------- | --------------------------------------- |
| `/`                        | Club landing page                       |
| `/candidatura`             | Membership application                  |
| `/confirmacao`             | Application received                    |
| `/politica-de-privacidade` | Privacy policy (LGPD), for both forms   |
| `/parcerias`               | Partnerships landing page               |
| `/candidatura-empresas`    | Partner (brand) application, multi-step |

The privacy policy describes the exact form fields, the providers that handle the data and the
absence of cookies and analytics. Update it, and its date, whenever one of those changes.

The old URLs keep working: `/index.html`, `/parcerias.html` and `/candidatura-empresas.html`
redirect to the routes above, and `/#/candidatura`-style links are redirected on load.

## Structure

- `src/app/(club)` and `src/app/(partners)` are two route groups with their own root layout and
  stylesheet, because the two sites use different base styles and fonts. Moving between them is a
  full page load; within each group navigation is client-side.
- `src/styles/tailwind.css` holds the shared Tailwind setup: the brand palette, a 4px spacing step
  and the original breakpoints as custom variants (`lte900:`, `lte820:`, `tablet:`, …). Preflight is
  deliberately not loaded, since the design relies on the browser's default element styles.
- `src/components/club`, `src/components/partners` and `src/components/shared` hold the page
  sections and interactive pieces (carousels, accordions, forms, mobile menu).
- Images live in `public/assets` and are served through `next/image`.
